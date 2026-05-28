import type { OtpResponse } from "../types/otp_api_response";
import type { OtpNumber } from "../types/otp_types";
import API from "./main.api";

export const verifyOtp = async (user_id: string, code: OtpNumber): Promise<OtpResponse> => {
    const res = await API.post<OtpResponse>(`/auth/verify/${user_id}`, code)
    return res.data
}