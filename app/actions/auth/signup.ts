import { SignupFormSchema, FormState } from "@/lib/definitions";
import z from "zod";

export async function signup(formData: FormData, state: FormState) {
    const validatedFields = SignupFormSchema.safeParse({
        name: formData.get('name'),
        email: formData.get('email'),
        password: formData.get('password'),
        'confirm-password': formData.get('confirm-password')
    })

    // If any form fields are invalid, return early
    if (!validatedFields.success) {
        return {
            errors: z.treeifyError(validatedFields.error),
        }
    }

    //calling db provider to create user

    

}