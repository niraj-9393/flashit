import ImageKit from '@imagekit/nodejs';
import { privateKeyImageKit } from '../constants';

export const client = new ImageKit({
    privateKey: privateKeyImageKit
});

const authenticationParameters = client.helper.getAuthenticationParameters();
console.log(authenticationParameters);