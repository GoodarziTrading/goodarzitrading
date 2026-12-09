import { z } from "zod";
import { defineCollection, defineConfig } from "v0-cms/config";

export default defineConfig({
  collections: {
    "saffron-prices": defineCollection({
      label: "Saffron prices",
      body: false,
      titleField: "title",
      schema: z.object({
        title: z.string().min(1),
        prices: z.array(z.object({ grade: z.string().min(1), usdPerKg: z.number().nonnegative() })),
      }),
    }),
  },
});
