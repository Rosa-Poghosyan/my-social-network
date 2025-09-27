export interface IUser {
    id: number;
    name: string;
    surname: string;
    login: string;
    password: string;
}

export type NewUser =  Omit<IUser, 'id'>

export type LoginUser = Pick<IUser, 'login' | 'password'>;

export type UpdateLoginUser = {
    password: string,
    newLogin: string
}

export type UpdateUserPassword = {
    oldPassword: string,
    newPassword: string
}