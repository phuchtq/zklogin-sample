// import jwt_decode from "jwt-decode";
// import { jwtToAddress, generateNonce } from "@mysten/sui/zklogin";

// export function createNonce() {
//     return generateNonce();
// }

// export function computeZkLoginAddress(idToken: string, salt: string) {
//     const decoded: any = jwt_decode(idToken);
//     const address = jwtToAddress(idToken, BigInt(salt));

//     return {
//         jwt: idToken,
//         decoded,
//         address,
//     };
// }

import jwt_decode, { JwtPayload } from "jwt-decode";
import { jwtToAddress, generateNonce, generateRandomness, getExtendedEphemeralPublicKey } from "@mysten/sui/zklogin";
import { PublicKey } from "@mysten/sui/cryptography";

export function createNonce(publicKey: PublicKey, maxEpoch: number, randomness: string) {
    return generateNonce(publicKey, maxEpoch, randomness);
}

// Helper to generate randomness
export function createRandomness() {
    return generateRandomness();
}

export function computeZkLoginAddress(idToken: string, salt: string) {
    const decoded = jwt_decode(idToken) as JwtPayload;
    const address = jwtToAddress(idToken, BigInt(salt));

    return {
        jwt: idToken,
        decoded,
        address,
    };
}
