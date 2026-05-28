export type RegisterResponse = {
    message : string
    user_id: string
    twilio_sid: string
    verified : boolean
}
export type ApiError = {
    message: string
    statusCodr : number
}

export type OtpResponse = {
    message : string
    verified : boolean    
}