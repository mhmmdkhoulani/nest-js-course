import z from 'zod';

export const createPropertySchema = z
  .object({
    name: z.string(),
    description: z.string().min(5).max(100),
    price: z.number().int().positive(),
    area: z.number().int().positive(),
  })
  .required();

export type CreatePropertyDtoZod = z.infer<typeof createPropertySchema>;
