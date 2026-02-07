import type { Principal } from "@icp-sdk/core/principal";
export interface Some<T> {
    __kind__: "Some";
    value: T;
}
export interface None {
    __kind__: "None";
}
export type Option<T> = Some<T> | None;
export interface GenderInformation {
    createdAt: Time;
    updatedAt: Time;
    pronouns: string;
    genderLabel: string;
}
export type Time = bigint;
export enum UserRole {
    admin = "admin",
    user = "user",
    guest = "guest"
}
export interface backendInterface {
    assignCallerUserRole(user: Principal, role: UserRole): Promise<void>;
    getAllGenderLabels(): Promise<Array<string>>;
    getCallerUserRole(): Promise<UserRole>;
    getGenderInformation(user: Principal): Promise<GenderInformation>;
    getGenderLabel(user: Principal): Promise<string>;
    getGenderLabelCounts(): Promise<Array<[string, bigint]>>;
    getGenderRegistrationTimestamp(user: Principal): Promise<Time>;
    getPronouns(user: Principal): Promise<string>;
    getTotalRegisteredUsers(): Promise<bigint>;
    isCallerAdmin(): Promise<boolean>;
    registerGenderInformation(genderLabel: string, pronouns: string): Promise<void>;
}
