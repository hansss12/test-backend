import { z } from "zod";

export const baseUserSchema = z.object({
  nama: z.string().min(1).max(100),
  kdUser: z.string().min(1).max(50),
  username: z.string().min(1).max(50),
  password: z.string().min(6).max(80),
  hakakses: z.string().min(6).max(20),
  kdklinik: z.string().min(6).max(10),
  kdcabang: z.string().min(6).max(10),
});
