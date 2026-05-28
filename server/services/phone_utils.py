def normalize_kenyan_phone(phone: str) -> str:
    phone = phone.strip()

    if phone.startswith("07"):
        return "+254" + phone[1:]  # 07 -> +2547

    if phone.startswith("01"):
        return "+254" + phone[1:]  # 01 -> +2541

    if phone.startswith("254"):
        return "+" + phone

    if phone.startswith("+254"):
        return phone

    raise ValueError("Invalid Kenyan phone number format")