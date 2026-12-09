// Minimal Yandex Cloud API helper: IAM token from the claude-admin authorized key.
import fs from 'fs'; import crypto from 'crypto';
export const K = JSON.parse(fs.readFileSync('_secrets/keys.json','utf8'));
export const P = K.primerkapro;
export async function token() {
  const sa = P.yandexCloudServiceAccount, b64 = o => Buffer.from(JSON.stringify(o)).toString('base64url'), now = Math.floor(Date.now()/1000);
  const h = b64({typ:'JWT',alg:'PS256',kid:sa.id}), b = b64({aud:'https://iam.api.cloud.yandex.net/iam/v1/tokens',iss:sa.service_account_id,iat:now,exp:now+3600});
  const s = crypto.sign('sha256', Buffer.from(h+'.'+b), {key:sa.private_key.replace(/^PLEASE DO NOT REMOVE THIS LINE!.*\n/,''), padding:crypto.constants.RSA_PKCS1_PSS_PADDING, saltLength:32}).toString('base64url');
  const r = await (await fetch('https://iam.api.cloud.yandex.net/iam/v1/tokens',{method:'POST',body:JSON.stringify({jwt:`${h}.${b}.${s}`})})).json();
  if (!r.iamToken) throw new Error(JSON.stringify(r)); return r.iamToken;
}
export async function api(t, method, url, body, extra={}) {
  const r = await fetch(url,{method,headers:{Authorization:'Bearer '+t,'Content-Type':'application/json',...extra},body:body?JSON.stringify(body):undefined});
  const txt = await r.text(); let j; try { j = JSON.parse(txt); } catch { j = txt; } return [r.status, j];
}
export async function waitOp(t, op) {
  for (let i=0; i<30 && !op.done; i++) { await new Promise(r=>setTimeout(r,1000)); [, op] = await api(t,'GET','https://operation.api.cloud.yandex.net/operations/'+op.id); }
  return op;
}
