export interface UserRes {
  id: number;
  nama: string;
  kdUser: string;
  username: string;
  hakakses: string;
  kdklinik: string;
  kdcabang: string;
  createdAt: string;
  updatedAt: string;
}

export interface UserReq {
  id: number;
  nama: string;
  kdUser: string;
  username: string;
  hakakses: string;
  kdklinik: string;
  kdcabang: string;
  password: string;
}
