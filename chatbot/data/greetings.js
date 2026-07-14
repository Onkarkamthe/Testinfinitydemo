// Starter dataset for chatbot – expands easily
const greetings = [
    {
        patterns: ["hi", "hello", "hey", "good morning", "good afternoon", "good evening"],
        responses: [
            "Hello! Welcome to Infinity Unisex Salon. How can I assist you today?",
            "Hi there! How can we help you look and feel your best?",
            "Hey! We're delighted to have you. What can we do for you?"
        ]
    },
    {
        patterns: ["who are you", "what is infinity"],
        responses: ["We are Infinity Unisex Salon, Wagholi’s most luxurious beauty destination."]
    },
    {
        patterns: ["timings", "hours", "open", "close", "working hours"],
        responses: ["We're open Mon–Sat 9AM–8PM and Sun 10AM–6PM."]
    },
    {
        patterns: ["location", "address", "where are you", "directions"],
        responses: ["We're at Shop No. 12, Royal Arcade, near Wagholi Chowk, Pune – 412207."]
    },
    {
        patterns: ["booking", "appointment", "reserve"],
        responses: ["You can book via our website form, call us at +91 80876 95569, or message us on WhatsApp."]
    },
    {
        patterns: ["contact", "phone", "email"],
        responses: ["Phone/WhatsApp: +91 80876 95569 | Email: hello@infinityunisexsalon.com"]
    },
    {
        patterns: ["thank", "thanks", "grateful"],
        responses: ["You're most welcome! We look forward to serving you."]
    },
    {
        patterns: ["bye", "goodbye", "see you"],
        responses: ["Goodbye! Take care, and see you soon at Infinity."]
    },
    {
        patterns: ["how are you", "whats up"],
        responses: ["We're doing great! Ready to pamper you with luxury treatments."]
    },
    {
        patterns: ["default"],
        responses: ["I'm still learning! For immediate help, call us at +91 80876 95569."]
    }
];

// Export if using modules; otherwise keep global.
if (typeof module !== 'undefined' && module.exports) {
    module.exports = greetings;
}