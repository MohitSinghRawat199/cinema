const Language={
    Eng:{
        id:1,
        title:"Learn from the Best!",
        About:"Our platform offers top-notch courses designed by industry experts to help you excel in your career."        
       },
    Hin:{
        id:1,
        title:"सर्वश्रेष्ठ से सीखें!",  
        About:"हमारा प्लेटफ़ॉर्म उद्योग विशेषज्ञों द्वारा डिज़ाइन किए गए उच्च गुणवत्ता वाले पाठ्यक्रम प्रदान करता है जो आपको अपने करियर में उत्कृष्टता प्राप्त करने में मदद करता है।"        
       },
    Mar:{
        id:1,
        title:"सर्वोत्तमांकडून शिका!",  
        About:"आमचे व्यासपीठ उद्योग तज्ञांनी डिझाइन केलेले उच्च दर्जाचे कोर्सेस ऑफर करते जे तुम्हाला तुमच्या करिअरमध्ये उत्कृष्टता साध्य करण्यात मदत करतात."        
       },
    Kan:{
        id:1,       
        title:"ಉತ್ತಮರಿಂದ ಕಲಿಯಿರಿ!",
        About:"ನಮ್ಮ ವೇದಿಕೆ ಉದ್ಯಮ ತಜ್ಞರು ವಿನ್ಯಾಸಗೊಳಿಸಿದ ಉನ್ನತ ಮಟ್ಟದ ಕೋರ್ಸ್‌ಗಳನ್ನು ನೀಡುತ್ತದೆ, ಇದು ನಿಮ್ಮ ವೃತ್ತಿಯಲ್ಲಿ ಯಶಸ್ಸು ಸಾಧಿಸಲು ಸಹಾಯ ಮಾಡುತ್ತದೆ."        
       },
    Tam:{
        id:1,       
        title:"சிறந்தவர்களிடமிருந்து கற்றுக்கொள்ளுங்கள்!",
        About:"எங்கள் தளம் தொழில்துறை நிபுணர்களால் வடிவமைக்கப்பட்ட சிறந்த தரமான பாடநெறிகளை வழங்குகிறது, இது உங்கள் தொழிலில் சிறந்து விளங்க உதவுகிறது."
         },
    Tel:{
        id:1,
        title:"ఉత్తముల నుండి నేర్చుకోండి!",
        About:"మా ప్లాట్‌ఫారం పరిశ్రమ నిపుణులు రూపొందించిన అగ్రస్థాయి కోర్సులను అందిస్తుంది, ఇది మీ కెరీర్‌లో విజయం సాధించడంలో సహాయపడుతుంది."        
    },    

}

const AccordianData=[
    {
        id:1,
        question:"What is the refund policy?",
        answer:"Our refund policy allows you to request a refund within 30 days of purchase if you're not satisfied with the course. Please refer to our full refund policy for more details."
    },
    {
        id:2,
        question:"How do I access the course materials?",
        answer:"Once you enroll in a course, you can access the materials through our online learning platform. Simply log in with your account credentials to start learning." 
    },  
    {
        id:3,
        question:"Are there any prerequisites for the courses?",        
        answer:"Most of our courses are designed for beginners and do not require any prior knowledge. However, some advanced courses may have specific prerequisites, which will be mentioned in the course description."
    },
    {   
        id:4,
        question:"Can I get a certificate after completing a course?",
        answer:"Yes, we provide a certificate of completion for most courses. You can download your certificate from your account dashboard once you finish all the course requirements."
    },
]

const CommentData =[ 
    {
        id:1,
        name:"John Doe",
        comment:"This platform has transformed my learning experience.",
        replies:[
            {
                id:1,
                name:"Jane Smith",
                comment:"I completely agree! The courses are top-notch."
            },
            {
                id:2,
                name:"Alice Johnson",
                comment:"The instructors are very knowledgeable and engaging."
            }
        ]
    },
    {
        id:2,
        name:"Emily Davis",
        comment:"I love the flexibility of learning at my own pace.",   
        replies:[   
            {
                id:1,
                name:"Michael Brown",   
                comment:"Same here! It fits perfectly into my busy schedule."
            }
        ]
    },
    {
        id:3,
        name:"Chris Wilson",    
        comment:"The community support is fantastic!",
    },
    {
        id:4,   
        name:"Sarah Lee",
        comment:"The variety of courses available is impressive.",
        replies:[
            {
                id:1,
                name:"David Kim",
                comment:"Absolutely! There's something for everyone."
            },
            {
                id:2,
                name:"Laura Martinez",
                comment:"I found courses that perfectly match my interests."
            
            },
            {
                id:3,
                name:"James Anderson",
                comment:"The course quality is consistently high."
            }
        ]
    }
]

export default {Language,AccordianData,CommentData};