import { z } from 'zod'

export const registerVaridator = z.object({
    username: z.string().min(4,"username must be at least 4 letters"),
    password: z.string().min(4,"pasword must be at least 4 letters"),
    email: z.email("email invaild"),
    phone: z.string().regex(/^[0-9]{10}$/,'Please check your phone number'),
})