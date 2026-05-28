import API from "./main.api";
import type { UserForm } from "../types/user_types";
import type { RegisterResponse } from "../types/user_api_response";

export const registerUser = async (
    payload: UserForm
): Promise<RegisterResponse> => {

    const res = await API.post<RegisterResponse>(
        "/auth/reg-user",
        payload
    )

    return res.data
}
