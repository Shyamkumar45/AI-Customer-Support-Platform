def should_escalate(sentiment: str, message: str):

    escalation_keywords = [
        "manager",
        "lawsuit",
        "angry",
        "terrible",
        "cancel",
        "refund",
        "complaint",
        "frustrated"
    ]

    message_lower = message.lower()

    keyword_match = any(
        word in message_lower
        for word in escalation_keywords
    )

    if sentiment == "negative" and keyword_match:

        return {
            "escalate": True,
            "reason": "Customer frustration detected"
        }

    return {
        "escalate": False,
        "reason": "No escalation needed"
    }