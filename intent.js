console.log("Intent.js is connected!");
let currentIntent = null;
// Detect urgency based on student input
function detectUrgency(text) {
    text = text.toLowerCase();

    if (
        text.includes("tomorrow") ||
        text.includes("today") ||
        text.includes("urgent") ||
        text.includes("asap")
    ) {
        return "High";
    }

    if (
        text.includes("next week") ||
        text.includes("in 7 days") ||
        text.includes("soon")
    ) {
        return "Medium";
    }

    return "Low";
}
function getPriorityOrder(urgency) {
    const priority = {
        High: 1,
        Medium: 2,
        Low: 3
    };

    return priority[urgency];
}

// Track how frequently each section is used
function saveIntentUsage(intent) {
    let usage = {};

    try {
        usage = JSON.parse(
            localStorage.getItem("intentUsage") || "{}"
        );

        if (Array.isArray(usage) || typeof usage !== "object" || usage === null) {
            usage = {};
        }
    } catch {
        usage = {};
    }

    usage[intent] = (usage[intent] || 0) + 1;

    localStorage.setItem(
        "intentUsage",
        JSON.stringify(usage)
    );

    console.log("Section usage:", usage);
}
function getMostUsedSection() {
    let usage = {};

    try {
        usage = JSON.parse(
            localStorage.getItem("intentUsage") || "{}"
        );
    } catch {
        usage = {};
    }

    const dislikedIntent = localStorage.getItem("dislikedIntent");

    let mostUsed = null;
    let highestCount = 0;

    for (let section in usage) {
        if (
            section !== dislikedIntent &&
            usage[section] > highestCount
        ) {
            highestCount = usage[section];
            mostUsed = section;
        }
    }

    return mostUsed;
}


function displayLearningActivity() {
    let usage = {};

    try {
        usage = JSON.parse(
            localStorage.getItem("intentUsage") || "{}"
        );
    } catch {
        usage = {};
    }

    const activity = document.getElementById("learningActivity");

    if (!activity) return;

    const language =
        localStorage.getItem("selectedLanguage") || "en";

    const t = translations[language] || translations.en;
    const en = translations.en;

    const sections = {
        exams: t.exams || en.exams,
        assignments: t.assignments || en.assignments,
        attendance: t.attendance || en.attendance,
        planner: t.planner || en.planner
    };

    activity.innerHTML = "";

    const mostUsed = getMostUsedSection();

    if (mostUsed) {
        const message = document.createElement("h4");

        message.textContent =
            (t.mostUsedSection || en.mostUsedSection) +
            ": " + sections[mostUsed];

        activity.appendChild(message);
    }

    for (let section in sections) {
        const count = usage[section] || 0;

        const item = document.createElement("p");

        item.textContent =
            sections[section] + ": " +
            count + " " +
            (t.uses || en.uses);

        activity.appendChild(item);
    }
}



function detectIntent(text) {
    text = text.toLowerCase();
    console.log("Student input:", text);

    // Exam-related requests
    if (
        text.includes("exam") ||
        text.includes("test") ||
        text.includes("quiz") ||
        text.includes("preparation") ||
        text.includes("revision") ||
        text.includes("upcoming exams")||
        text.includes("परीक्षा") ||
        text.includes("एग्जाम") ||
        text.includes("टेस्ट") ||
        text.includes("पढ़ाई की तैयारी") ||
        text.includes("रिवीजन")
    ) {
        return "exams";
    }

   
// Attendance-related requests
if (
    text.includes("attendance") ||
    text.includes("absent") ||
    text.includes("present") ||
    text.includes("missed class") ||
    text.includes("missed classes") ||
    text.includes("missed") ||
    text.includes("how many classes") ||
    text.includes("attendance percentage") ||
    text.includes("class attendance") ||
    text.includes("attendance record")||
    text.includes("उपस्थिति") ||
    text.includes("कक्षा में उपस्थित") ||
    text.includes("गैरहाजिर") ||
    text.includes("अनुपस्थित") ||
    text.includes("कितनी कक्षाएं")
) {
    return "attendance";
}


  // Assignment-related requests
if (
    text.includes("assignment") ||
    text.includes("homework") ||
    text.includes("submission") ||
    text.includes("pending work") ||
    text.includes("pending tasks") ||
    text.includes("work pending") ||
    text.includes("too much work")||
    text.includes("असाइनमेंट") ||
    text.includes("गृहकार्य") ||
    text.includes("काम बाकी") ||
    text.includes("लंबित कार्य") ||
    text.includes("जमा करना")
) {
    return "assignments";
}

// Study planner-related requests
if (
    text.includes("study plan") ||
    text.includes("timetable") ||
    text.includes("schedule") ||
    text.includes("organize my study") ||
    text.includes("plan my day") ||
    text.includes("study routine") ||
    text.includes("struggling with my subjects") ||
    text.includes("what should i focus on today") ||
    text.includes("organize my tasks") ||
    text.includes("organise my tasks") ||
    text.includes("focus on today") ||
    text.includes("manage my tasks")||
    text.includes("समय सारणी") ||
    text.includes("पढ़ाई की योजना") ||
    text.includes("अध्ययन योजना") ||
    text.includes("आज क्या पढ़ूं") ||
    text.includes("पढ़ाई का समय") ||
    text.includes("मेरी पढ़ाई व्यवस्थित करें")
) {
    return "planner";
}
return "unknown";
}


const intentInput = document.getElementById("intentInput");
const intentButton = document.getElementById("intentButton");
const workspaceTitle = document.getElementById("workspaceTitle");
const workspaceContent = document.getElementById("workspaceContent");

const workspaceLayouts = {
    exams: {
        title: "📚 Exam Preparation Workspace",
        content: `
            <div class="card">
                <h3>Revision Checklist</h3>
                <p>List important topics you need to revise.</p>
            </div>
            <div class="card">
                <h3>Practice Questions</h3>
                <p>Practise previous questions and test your understanding.</p>
            </div>
            <div class="card">
                <h3>Exam Strategy</h3>
                <p>Divide your preparation time between subjects.</p>
            </div>
        `
    },
    attendance: {
        title: "📅 Attendance Workspace",
        content: `
            <div class="card">
                <h3>Attendance Overview</h3>
                <p>Check your attendance percentage regularly.</p>
            </div>
            <div class="card">
                <h3>Missed Classes</h3>
                <p>Identify missed classes and catch up on lessons.</p>
            </div>
            <div class="card">
                <h3>Attendance Goal</h3>
                <p>Attend upcoming classes regularly.</p>
            </div>
        `
    },
    assignments: {
        title: "📝 Assignment Workspace",
        content: `
            <div class="card">
                <h3>Pending Assignments</h3>
                <p>List assignments that need to be completed.</p>
            </div>
            <div class="card">
                <h3>Priority Tasks</h3>
                <p>Complete the most urgent assignments first.</p>
            </div>
            <div class="card">
                <h3>Submission Tracker</h3>
                <p>Keep track of assignment deadlines.</p>
            </div>
        `
    },
    planner: {
        title: "🎯 Study Planning Workspace",
        content: `
            <div class="card">
                <h3>Daily Study Plan</h3>
                <p>Divide your day into smaller study sessions.</p>
            </div>
            <div class="card">
                <h3>Subject Priorities</h3>
                <p>Choose which subjects need more attention.</p>
            </div>
            <div class="card">
                <h3>Study Routine</h3>
                <p>Build a consistent daily study habit.</p>
            </div>
        `
    }
};

// Task-specific workspace content

const workspaceTranslations = {
    hi: {
        exams: {
            title: "📚 परीक्षा तैयारी कार्यक्षेत्र",
            content: `
                <div class="card">
                    <h3>पुनरावृत्ति सूची</h3>
                    <p>उन महत्वपूर्ण विषयों की सूची बनाएँ जिन्हें आपको दोहराना है।</p>
                </div>
                <div class="card">
                    <h3>अभ्यास प्रश्न</h3>
                    <p>पिछले प्रश्नों का अभ्यास करें और अपनी समझ जाँचें।</p>
                </div>
                <div class="card">
                    <h3>परीक्षा रणनीति</h3>
                    <p>अपने विषयों के बीच तैयारी का समय बाँटें।</p>
                </div>
            `
        },

        attendance: {
            title: "📅 उपस्थिति कार्यक्षेत्र",
            content: `
                <div class="card">
                    <h3>उपस्थिति विवरण</h3>
                    <p>अपनी उपस्थिति का प्रतिशत नियमित रूप से जाँचें।</p>
                </div>
                <div class="card">
                    <h3>छूटी हुई कक्षाएँ</h3>
                    <p>छूटी हुई कक्षाओं की पहचान करें और उनकी पढ़ाई पूरी करें।</p>
                </div>
                <div class="card">
                    <h3>उपस्थिति लक्ष्य</h3>
                    <p>आने वाली कक्षाओं में नियमित रूप से उपस्थित रहें।</p>
                </div>
            `
        },
        assignments: {
            title: "📝 असाइनमेंट कार्यक्षेत्र",
            content:`
                <div class="card">
                    <h3>लंबित असाइनमेंट</h3>
                    <p>पूरे किए जाने वाले असाइनमेंट की सूची बनाएँ।</p>
                </div>
                <div class="card">
                    <h3>प्राथमिकता वाले कार्य</h3>
                    <p>सबसे जरूरी असाइनमेंट पहले पूरे करें।</p>
                </div>
                <div class="card">
                    <h3>जमा करने की जानकारी</h3>
                    <p>अपने असाइनमेंट की अंतिम तिथियों पर नज़र रखें।</p>
                </div>
            `
        },
        planner: {
            title: "🎯 अध्ययन योजना कार्यक्षेत्र",
            content: `
                <div class="card">
                    <h3>दैनिक अध्ययन योजना</h3>
                    <p>अपने दिन को छोटे अध्ययन सत्रों में बाँटें।</p>
                </div>
                <div class="card">
                    <h3>विषय प्राथमिकताएँ</h3>
                    <p>चुनें कि किन विषयों पर अधिक ध्यान देना है।</p>
                </div>
                <div class="card">
                    <h3>अध्ययन दिनचर्या</h3>
                    <p>नियमित दैनिक अध्ययन की आदत बनाएँ।</p>
                </div>
            `
        }
    },

    ta: {
        exams: {
            title: "📚 தேர்வு தயாரிப்பு பணியிடம்",
            content: `
                <div class="card">
                    <h3>மறுபார்வை பட்டியல்</h3>
                    <p>மீண்டும் படிக்க வேண்டிய முக்கிய தலைப்புகளைப் பட்டியலிடுங்கள்.</p>
                </div>
                <div class="card">
                    <h3>பயிற்சி கேள்விகள்</h3>
                    <p>முந்தைய கேள்விகளைப் பயிற்சி செய்து உங்கள் புரிதலைச் சரிபாருங்கள்.</p>
                </div>
                <div class="card">
                    <h3>தேர்வு உத்தி</h3>
                    <p>பாடங்களுக்கு இடையே உங்கள் தயாரிப்பு நேரத்தைப் பிரித்துக் கொள்ளுங்கள்.</p>
                </div>
            `
        },
        attendance: {
            title: "📅 வருகைப் பதிவு பணியிடம்",
            content: `
                <div class="card">
                    <h3>வருகை விவரம்</h3>
                    <p>உங்கள் வருகை சதவீதத்தைத் தொடர்ந்து சரிபாருங்கள்.</p>
                </div>
                <div class="card">
                    <h3>தவறவிட்ட வகுப்புகள்</h3>
                    <p>தவறவிட்ட வகுப்புகளைக் கண்டறிந்து பாடங்களைப் படியுங்கள்.</p>
                </div>
                <div class="card">
                    <h3>வருகை இலக்கு</h3>
                    <p>வரவிருக்கும் வகுப்புகளில் தவறாமல் கலந்து கொள்ளுங்கள்.</p>
                </div>
            `
        },
        assignments: {
            title: "📝 பணிகள் பணியிடம்",
            content: `
                <div class="card">
                    <h3>நிலுவைப் பணிகள்</h3>
                    <p>முடிக்க வேண்டிய பணிகளின் பட்டியலை உருவாக்குங்கள்.</p>
                </div>
                <div class="card">
                    <h3>முன்னுரிமைப் பணிகள்</h3>
                    <p>முக்கியமான பணிகளை முதலில் முடிக்குங்கள்.</p>
                </div>
                <div class="card">
                    <h3>சமர்ப்பிப்பு கண்காணிப்பு</h3>
                    <p>பணிகளின் கடைசி தேதிகளைக் கண்காணியுங்கள்.</p>
                </div>
            `
        },
        planner: {
            title: "🎯 படிப்புத் திட்டமிடல் பணியிடம்",
            content: `
                <div class="card">
                    <h3>தினசரி படிப்புத் திட்டம்</h3>
                    <p>உங்கள் நாளைச் சிறிய படிப்பு நேரங்களாகப் பிரியுங்கள்.</p>
                </div>
                <div class="card">
                    <h3>பாட முன்னுரிமைகள்</h3>
                    <p>எந்தப் பாடங்களுக்கு அதிக கவனம் தேவை என்பதைத் தேர்ந்தெடுங்கள்.</p>
                </div>
                <div class="card">
                    <h3>படிப்பு வழக்கம்</h3>
                    <p>தினசரி படிக்கும் பழக்கத்தை உருவாக்குங்கள்.</p>
                </div>
            `
        }
    },
        te: {
        exams: {
            title: "📚 పరీక్షల తయారీ కార్యస్థలం",
            content: `
                <div class="card">
                    <h3>పునశ్చరణ జాబితా</h3>
                    <p>మళ్లీ చదవాల్సిన ముఖ్యమైన అంశాలను జాబితా చేయండి.</p>
                </div>
                <div class="card">
                    <h3>అభ్యాస ప్రశ్నలు</h3>
                    <p>మునుపటి ప్రశ్నలను సాధన చేసి మీ అవగాహనను పరీక్షించుకోండి.</p>
                </div>
                <div class="card">
                    <h3>పరీక్ష వ్యూహం</h3>
                    <p>విషయాల మధ్య మీ తయారీ సమయాన్ని విభజించండి.</p>
                </div>
            `
        },
        attendance: {
            title: "📅 హాజరు కార్యస్థలం",
            content: `
                <div class="card">
                    <h3>హాజరు వివరాలు</h3>
                    <p>మీ హాజరు శాతాన్ని క్రమం తప్పకుండా తనిఖీ చేయండి.</p>
                </div>
                <div class="card">
                    <h3>మిస్ అయిన తరగతులు</h3>
                    <p>మిస్ అయిన తరగతులను గుర్తించి పాఠాలను పూర్తి చేయండి.</p>
                </div>
                <div class="card">
                    <h3>హాజరు లక్ష్యం</h3>
                    <p>రాబోయే తరగతులకు క్రమం తప్పకుండా హాజరుకండి.</p>
                </div>
            `
        },
        assignments: {
            title: "📝 అసైన్‌మెంట్ కార్యస్థలం",
            content: `
                <div class="card">
                    <h3>పెండింగ్ అసైన్‌మెంట్లు</h3>
                    <p>పూర్తి చేయాల్సిన అసైన్‌మెంట్ల జాబితాను రూపొందించండి.</p>
                </div>
                <div class="card">
                    <h3>ప్రాధాన్యత పనులు</h3>
                    <p>ముఖ్యమైన పనులను ముందుగా పూర్తి చేయండి.</p>
                </div>
                <div class="card">
                    <h3>సమర్పణ ట్రాకర్</h3>
                    <p>అసైన్‌మెంట్ల చివరి తేదీలను గమనించండి.</p>
                </div>
            `
        },
        planner: {
            title: "🎯 అధ్యయన ప్రణాళిక కార్యస్థలం",
            content: `
                <div class="card">
                    <h3>రోజువారీ అధ్యయన ప్రణాళిక</h3>
                    <p>మీ రోజును చిన్న అధ్యయన సమయాలుగా విభజించండి.</p>
                </div>
                <div class="card">
                    <h3>విషయాల ప్రాధాన్యతలు</h3>
                    <p>ఏ విషయాలపై ఎక్కువ శ్రద్ధ పెట్టాలో ఎంచుకోండి.</p>
                </div>
                <div class="card">
                    <h3>అధ్యయన అలవాటు</h3>
                    <p>రోజూ చదివే అలవాటును పెంపొందించుకోండి.</p>
                </div>
            `
        }
    },
        ml: {
        exams: {
            title: "📚 പരീക്ഷാ തയ്യാറെടുപ്പ് ഇടം",
            content: `
                <div class="card">
                    <h3>ആവർത്തന പട്ടിക</h3>
                    <p>വീണ്ടും പഠിക്കേണ്ട പ്രധാന വിഷയങ്ങൾ പട്ടികപ്പെടുത്തുക.</p>
                </div>
                <div class="card">
                    <h3>പരിശീലന ചോദ്യങ്ങൾ</h3>
                    <p>മുൻവർഷ ചോദ്യങ്ങൾ പരിശീലിച്ച് നിങ്ങളുടെ അറിവ് പരിശോധിക്കുക.</p>
                </div>
                <div class="card">
                    <h3>പരീക്ഷാ തന്ത്രം</h3>
                    <p>വിഷയങ്ങൾക്കിടയിൽ നിങ്ങളുടെ പഠനസമയം വിഭജിക്കുക.</p>
                </div>
            `
        },
        attendance: {
            title: "📅 ഹാജർ വിവരങ്ങൾ",
            content: `
                <div class="card">
                    <h3>ഹാജർ വിശദാംശങ്ങൾ</h3>
                    <p>നിങ്ങളുടെ ഹാജർ ശതമാനം പതിവായി പരിശോധിക്കുക.</p>
                </div>
                <div class="card">
                    <h3>നഷ്ടമായ ക്ലാസുകൾ</h3>
                    <p>നഷ്ടമായ ക്ലാസുകൾ കണ്ടെത്തി പാഠങ്ങൾ പഠിക്കുക.</p>
                </div>
                <div class="card">
                    <h3>ഹാജർ ലക്ഷ്യം</h3>
                    <p>വരാനിരിക്കുന്ന ക്ലാസുകളിൽ പതിവായി പങ്കെടുക്കുക.</p>
                </div>
            `
        },
        assignments: {
            title: "📝 അസൈൻമെന്റ് ഇടം",
            content: `
                <div class="card">
                    <h3>പൂർത്തിയാക്കാത്ത അസൈൻമെന്റുകൾ</h3>
                    <p>പൂർത്തിയാക്കേണ്ട അസൈൻമെന്റുകളുടെ പട്ടിക തയ്യാറാക്കുക.</p>
                </div>
                <div class="card">
                    <h3>മുൻഗണനാ ജോലികൾ</h3>
                    <p>ഏറ്റവും പ്രധാനപ്പെട്ട ജോലികൾ ആദ്യം പൂർത്തിയാക്കുക.</p>
                </div>
                <div class="card">
                    <h3>സമർപ്പണ ട്രാക്കർ</h3>
                    <p>അസൈൻമെന്റുകളുടെ അവസാന തീയതികൾ ശ്രദ്ധിക്കുക.</p>
                </div>
            `
        },
        planner: {
            title: "🎯 പഠന ആസൂത്രണ ഇടം",
            content: `
                <div class="card">
                    <h3>ദൈനംദിന പഠന പദ്ധതി</h3>
                    <p>നിങ്ങളുടെ ദിവസത്തെ ചെറിയ പഠന സെഷനുകളായി വിഭജിക്കുക.</p>
                </div>
                <div class="card">
                    <h3>വിഷയ മുൻഗണനകൾ</h3>
                    <p>ഏത് വിഷയങ്ങൾക്കാണ് കൂടുതൽ ശ്രദ്ധ വേണ്ടതെന്ന് തിരഞ്ഞെടുക്കുക.</p>
                </div>
                <div class="card">
                    <h3>പഠന ശീലം</h3>
                    <p>ദിവസവും പഠിക്കുന്ന ശീലം വളർത്തിയെടുക്കുക.</p>
                </div>
            `
        }
    }

};


// Interactive Revision Checklist

const checklistTranslations = {
    en: {
        title: "My Revision Checklist",
        placeholder: "Enter a topic to revise",
        add: "Add Topic",
        empty: "No topics added yet.",
        completed: "Completed",
        delete: "Delete"
    },
    hi: {
        title: "मेरी पुनरावृत्ति सूची",
        placeholder: "दोहराने के लिए विषय लिखें",
        add: "विषय जोड़ें",
        empty: "अभी कोई विषय नहीं जोड़ा गया है।",
        completed: "पूरा हुआ",
        delete: "हटाएँ"
    },
    ta: {
        title: "எனது மறுபார்வை பட்டியல்",
        placeholder: "மீண்டும் படிக்க வேண்டிய தலைப்பை உள்ளிடுங்கள்",
        add: "தலைப்பைச் சேர்க்கவும்",
        empty: "இன்னும் தலைப்புகள் சேர்க்கப்படவில்லை.",
        completed: "முடிந்தது",
        delete: "நீக்கு"
    },
    te: {
        title: "నా పునశ్చరణ జాబితా",
        placeholder: "చదవాల్సిన అంశాన్ని నమోదు చేయండి",
        add: "అంశాన్ని జోడించండి",
        empty: "ఇంకా అంశాలు జోడించలేదు.",
        completed: "పూర్తయింది",
        delete: "తొలగించు"
    },
    ml: {
        title: "എന്റെ ആവർത്തന പട്ടിക",
        placeholder: "പഠിക്കേണ്ട വിഷയം നൽകുക",
        add: "വിഷയം ചേർക്കുക",
        empty: "ഇതുവരെ വിഷയങ്ങളൊന്നും ചേർത്തിട്ടില്ല.",
        completed: "പൂർത്തിയായി",
        delete: "നീക്കം ചെയ്യുക"
    }
};

function renderRevisionChecklist() {
    const language = localStorage.getItem("selectedLanguage") || "en";
    const t = checklistTranslations[language] || checklistTranslations.en;

    const card = document.createElement("div");
    card.className = "card";

    const heading = document.createElement("h3");
    heading.textContent = t.title;

    const input = document.createElement("input");
    input.type = "text";
    input.placeholder = t.placeholder;

    const addButton = document.createElement("button");
    addButton.textContent = t.add;
    addButton.type = "button";

    const list = document.createElement("div");

    card.appendChild(heading);
    card.appendChild(input);
    card.appendChild(addButton);
    card.appendChild(list);

    workspaceContent.appendChild(card);

    let topics = [];

    try {
        topics = JSON.parse(
            localStorage.getItem("revisionTopics") || "[]"
        );
        if (!Array.isArray(topics)) topics = [];
    } catch {
        topics = [];
    }

    function displayTopics() {
        list.innerHTML = "";

        if (topics.length === 0) {
            const message = document.createElement("p");
            message.textContent = t.empty;
            list.appendChild(message);
            return;
        }

        topics.forEach(function(topic, index) {
            const row = document.createElement("div");

            const checkbox = document.createElement("input");
            checkbox.type = "checkbox";
            checkbox.checked = topic.completed;

            const topicText = document.createElement("span");
            topicText.textContent = topic.name;

            if (topic.completed) {
                topicText.style.textDecoration = "line-through";
            }

            const deleteButton = document.createElement("button");
            deleteButton.textContent = t.delete;
            deleteButton.type = "button";

            checkbox.addEventListener("change", function() {
                topics[index].completed = checkbox.checked;
                saveTopics();
                displayTopics();
            });

            deleteButton.addEventListener("click", function() {
                topics.splice(index, 1);
                saveTopics();
                displayTopics();
            });

            row.appendChild(checkbox);
            row.appendChild(topicText);
            row.appendChild(deleteButton);

            list.appendChild(row);
        });
    }

    function saveTopics() {
        localStorage.setItem("revisionTopics", JSON.stringify(topics));
    }

    function addTopic() {
        const topicName = input.value.trim();

        if (topicName === "") {
            alert("Please enter a topic!");
            return;
        }

        topics.push({
            name: topicName,
            completed: false
        });

        saveTopics();
        input.value = "";
        displayTopics();
    }

    addButton.addEventListener("click", addTopic);

    input.addEventListener("keydown", function(event) {
        if (event.key === "Enter") {
            addTopic();
        }
    });

    displayTopics();
}

function updateWorkspace(intent, urgency = "Low") {
    const language = localStorage.getItem("selectedLanguage") || "en";

    const layout =
        (workspaceTranslations[language] &&
         workspaceTranslations[language][intent]) ||
        workspaceLayouts[intent];

    if (!layout) return;

    workspaceTitle.textContent = layout.title;

    const template = document.createElement("div");
    template.innerHTML = layout.content;

    let components = Array.from(template.querySelectorAll(".card"));

    const componentLimits = {
        exams: { High: 2, Medium: 3, Low: 3 },
        attendance: { High: 2, Medium: 3, Low: 3 },
        assignments: { High: 2, Medium: 3, Low: 3 },
        planner: { High: 2, Medium: 3, Low: 3 }
    };

    const limit = componentLimits[intent]?.[urgency] || 3;
    components = components.slice(0, limit);

    workspaceContent.innerHTML = "";

    components.forEach(component => {
        workspaceContent.appendChild(component);
    });

    if (intent === "attendance") {
        renderAttendanceCalculator();
    }

    if (intent === "planner") {
        renderStudySessions();
    }

    if (intent === "exams") {
        const firstCard = workspaceContent.querySelector(".card");

        if (firstCard) {
            firstCard.remove();
        }

        renderRevisionChecklist();
    }

    console.log("Workspace updated:", intent, urgency, language);
}



function renderAttendanceCalculator() {
    workspaceContent.innerHTML += `
        <div class="card">
            <h3>Attendance Calculator</h3>

            <label>Total Classes:</label>
            <input type="number" id="totalClasses" min="1" placeholder="Enter total classes">

            <label>Classes Attended:</label>
            <input type="number" id="attendedClasses" min="0" placeholder="Enter attended classes">

            <button onclick="calculateAttendance()">Calculate</button>

            <p id="attendanceResult"></p>
        </div>
    `;
}
function calculateAttendance() {
    const total = Number(document.getElementById("totalClasses").value);
    const attended = Number(document.getElementById("attendedClasses").value);
    const result = document.getElementById("attendanceResult");

    if (total <= 0 || attended < 0 || attended > total) {
        result.textContent = "Please enter valid class numbers.";
        return;
    }

    const percentage = (attended / total) * 100;

    result.textContent =
        "Your attendance: " + percentage.toFixed(2) + "%";
}
// Update navigation based on student intent
function updateNavigation(intent) {
    const navigationItems = {
        exams: "navExams",
        attendance: "navAttendance",
        assignments: "navAssignments",
        planner: "navPlanner"
    };

    // Remove active state from all navigation links
    Object.values(navigationItems).forEach(function(id) {
        document.getElementById(id).classList.remove("active");
    });

    document.getElementById("navDashboard").classList.remove("active");

    // Highlight the navigation item matching the student's goal
    const selectedNav = document.getElementById(navigationItems[intent]);

    if (selectedNav) {
        selectedNav.classList.add("active");
    }
}


intentButton.addEventListener("click", function () {
    console.log("Go button clicked!");

    const userText = intentInput.value.trim();

    if (userText === "") {
        alert("Please enter what you want to do today!");
        return;
    }

    const detectedIntent = detectIntent(userText);
    console.log("Final detected intent:", detectedIntent);
    currentIntent = detectedIntent;
    // Detect and display urgency
    
    // Display urgency on dashboard
    const urgencyDisplay =
        document.getElementById("urgencyDisplay");

    const prioritySection =
        document.getElementById("prioritySection");

    


// Personalized recommendation messages

const recommendationMessage = document.getElementById("recommendationMessage");


const recommendations = {
    en: {
        exams: "📚 Focus on exam preparation. Revise important topics and practise previous questions.",
        attendance: "📅 Keep track of your attendance. Attend upcoming classes regularly to improve your attendance.",
        assignments: "📝 Prioritize your pending assignments. Complete the most urgent tasks first.",
        planner: "🎯 Create a daily study schedule. Divide your subjects into smaller study sessions."
    },

    hi: {
        exams: "📚 परीक्षा की तैयारी पर ध्यान दें। महत्वपूर्ण विषयों को दोहराएँ और पिछले प्रश्नों का अभ्यास करें।",
        attendance: "📅 अपनी उपस्थिति पर नज़र रखें। उपस्थिति सुधारने के लिए नियमित रूप से कक्षाओं में जाएँ।",
        assignments: "📝 अपने लंबित असाइनमेंट को प्राथमिकता दें। सबसे जरूरी कार्य पहले पूरे करें।",
        planner: "🎯 दैनिक अध्ययन समय-सारणी बनाएँ। अपने विषयों को छोटे अध्ययन सत्रों में बाँटें।"
    },

    ta: {
        exams: "📚 தேர்வு தயாரிப்பில் கவனம் செலுத்துங்கள். முக்கிய தலைப்புகளை மீண்டும் படித்து முந்தைய கேள்விகளைப் பயிற்சி செய்யுங்கள்.",
        attendance: "📅 உங்கள் வருகைப் பதிவைக் கண்காணியுங்கள். வருகையை மேம்படுத்த வகுப்புகளுக்குத் தொடர்ந்து செல்லுங்கள்.",
        assignments: "📝 நிலுவையில் உள்ள பணிகளுக்கு முன்னுரிமை கொடுங்கள். அவசரமான பணிகளை முதலில் முடிக்குங்கள்.",
        planner: "🎯 தினசரி படிப்புத் திட்டத்தை உருவாக்குங்கள். பாடங்களைச் சிறிய படிப்பு நேரங்களாகப் பிரியுங்கள்."
    },

    te: {
        exams: "📚 పరీక్షల తయారీపై దృష్టి పెట్టండి. ముఖ్యమైన అంశాలను పునశ్చరణ చేసి గత ప్రశ్నలను సాధన చేయండి.",
        attendance: "📅 మీ హాజరును గమనించండి. హాజరును మెరుగుపరచడానికి తరగతులకు క్రమం తప్పకుండా హాజరుకండి.",
        assignments: "📝 పెండింగ్ అసైన్‌మెంట్లకు ప్రాధాన్యత ఇవ్వండి. అత్యవసరమైన పనులను ముందుగా పూర్తి చేయండి.",
        planner: "🎯 రోజువారీ అధ్యయన షెడ్యూల్‌ను రూపొందించండి. విషయాలను చిన్న అధ్యయన సెషన్‌లుగా విభజించండి."
    },

    ml: {
        exams: "📚 പരീക്ഷാ തയ്യാറെടുപ്പിൽ ശ്രദ്ധ കേന്ദ്രീകരിക്കുക. പ്രധാന വിഷയങ്ങൾ ആവർത്തിച്ച് പഠിക്കുകയും മുൻവർഷ ചോദ്യങ്ങൾ പരിശീലിക്കുകയും ചെയ്യുക.",
        attendance: "📅 നിങ്ങളുടെ ഹാജർ ശ്രദ്ധിക്കുക. ഹാജർ മെച്ചപ്പെടുത്താൻ ക്ലാസുകളിൽ പതിവായി പങ്കെടുക്കുക.",
        assignments: "📝 പൂർത്തിയാക്കാത്ത അസൈൻമെന്റുകൾക്ക് മുൻഗണന നൽകുക. അടിയന്തര ജോലികൾ ആദ്യം പൂർത്തിയാക്കുക.",
        planner: "🎯 ദൈനംദിന പഠന സമയക്രമം തയ്യാറാക്കുക. വിഷയങ്ങളെ ചെറിയ പഠന സെഷനുകളായി വിഭജിക്കുക."
    }
};


const urgencyMessages = {
    en: {
        High: "⚡ Urgent! Focus on important topics first.",
        Medium: "📌 Plan your study sessions carefully.",
        Low: "🌱 Keep following your regular study routine."
    },
    hi: {
        High: "⚡ तुरंत तैयारी करें और महत्वपूर्ण विषयों पर ध्यान दें।",
        Medium: "📌 अपने अध्ययन सत्रों की योजना बनाएँ।",
        Low: "🌱 अपनी नियमित अध्ययन दिनचर्या जारी रखें।"
    },
    ta: {
        High: "⚡ அவசரம்! முக்கியமான தலைப்புகளில் முதலில் கவனம் செலுத்துங்கள்.",
        Medium: "📌 உங்கள் படிப்பு நேரத்தைத் திட்டமிடுங்கள்.",
        Low: "🌱 உங்கள் வழக்கமான படிப்பு முறையைத் தொடருங்கள்."
    },
    te: {
        High: "⚡ అత్యవసరం! ముందుగా ముఖ్యమైన అంశాలపై దృష్టి పెట్టండి.",
        Medium: "📌 మీ అధ్యయన సమయాలను జాగ్రత్తగా ప్లాన్ చేయండి.",
        Low: "🌱 మీ సాధారణ అధ్యయన దినచర్యను కొనసాగించండి."
    },
    ml: {
        High: "⚡ അടിയന്തിരം! പ്രധാന വിഷയങ്ങളിൽ ആദ്യം ശ്രദ്ധിക്കുക.",
        Medium: "📌 നിങ്ങളുടെ പഠന സമയം ആസൂത്രണം ചെയ്യുക.",
        Low: "🌱 നിങ്ങളുടെ പതിവ് പഠനരീതി തുടരുക."
    }
};
const selectedLanguage =
    localStorage.getItem("selectedLanguage") || "en";
    const currentRecommendations =
    recommendations[selectedLanguage] || recommendations.en;

const currentUrgencyMessages =
    urgencyMessages[selectedLanguage] || urgencyMessages.en;
    console.log("Recommendation element:", recommendationMessage);
console.log("Selected language:", selectedLanguage);

    console.log("Detected intent:", detectedIntent);

    const dynamicWorkspace =
        document.getElementById("dynamicWorkspace");

    if (detectedIntent === "unknown") {
        alert("Sorry, I couldn't understand your goal. Please try again.");

        if (dynamicWorkspace) {
            dynamicWorkspace.style.display = "none";
        }

        if (prioritySection) {
            prioritySection.style.display = "none";
        }

} else {
    if (dynamicWorkspace) {
            dynamicWorkspace.style.display = "block";
    }

    // Detect urgency only for valid goals
    const urgency = detectUrgency(userText);
    console.log("Recommendation element:", recommendationMessage);
console.log("Recommendation data:", recommendations[detectedIntent]);
    if (recommendationMessage && currentRecommendations[detectedIntent]) {
        console.log("Recommendation block executed!");
    const baseRecommendation =
    currentRecommendations[detectedIntent];

    const urgencyRecommendation =
    currentUrgencyMessages[urgency];

    recommendationMessage.textContent =
        baseRecommendation + " " + urgencyRecommendation;
       console.log(
        "FINAL RECOMMENDATION:",
        recommendationMessage.textContent
); 
}
    saveIntentUsage(detectedIntent);
    displayLearningActivity();
    console.log("Recommendation element:", recommendationMessage);
    console.log("Recommendation data:", recommendations[detectedIntent]);
    console.log("Selected language:", selectedLanguage);
    console.log("Recommendation block executed!");

    console.log("Detected urgency:", urgency);

    localStorage.setItem("studentUrgency", urgency);

    // Display urgency on dashboard
    if (urgencyDisplay && prioritySection) {
        prioritySection.style.display = "block";
        urgencyDisplay.textContent = "Task Priority: " + urgency;
        urgencyDisplay.className = "urgency-" + urgency.toLowerCase();
    }

    rearrangeDashboard(detectedIntent,urgency);
    updateWorkspace(detectedIntent, urgency);
    updateNavigation(detectedIntent);
}
    
});
function rearrangeDashboard(intent, urgency) {
    console.log("Rearrange function called!");
    const dashboard = document.querySelector(".overview");
    console.log("Dashboard found:", dashboard);

    if (!dashboard) {
        console.log("Dashboard section not found!");
        return;
    }

    const cards = {
        attendance: document.getElementById("attendanceCard"),
        assignments: document.getElementById("assignmentCard"),
        exams: document.getElementById("examCard"),
        planner: document.getElementById("progressCard")
    };
    console.log("Cards found:", cards);

if (Object.values(cards).some(card => !card)) {
    console.log("One or more dashboard cards were not found!");
    return;
}

// Remove previous highlights
Object.values(cards).forEach(function (card) {
    card.classList.remove("highlight");
});

// Highlight the relevant card
cards[intent].classList.add("highlight");
// Assign priority order to the selected card
cards[intent].style.order = getPriorityOrder(urgency);
// Remove previous priority labels
dashboard.querySelectorAll(".urgency-card-label").forEach(function(label) {
    label.remove();
});

// Create priority label
const priorityLabel = document.createElement("span");

priorityLabel.className =
    "urgency-card-label urgency-" + urgency.toLowerCase();

priorityLabel.textContent = urgency + " Priority";

// Add label to the relevant card
cards[intent].appendChild(priorityLabel);
  
    if (Object.values(cards).some(card => !card)) {
        console.log("One or more dashboard cards were not found!");
        return;
    }


    const order = {
        attendance: ["attendance", "assignments", "exams", "planner"],
        assignments: ["assignments", "exams", "attendance", "planner"],
        exams: ["exams", "assignments", "attendance", "planner"],
        planner: ["planner", "assignments", "exams", "attendance"]
    };

    order[intent].forEach(function (name, index) {
    dashboard.appendChild(cards[name]);

    if (name !== intent) {
        cards[name].style.order = index + 1;
    }
});

cards[intent].style.order = 0;
    console.log("New card order:", order[intent]);
    console.log(
    "Actual DOM order:",
    Array.from(dashboard.children).map(card => card.id)
    );
}
window.addEventListener("load", function () {
    const savedIntent = localStorage.getItem("preferredIntent");

    const savedUrgency =
        localStorage.getItem("studentUrgency") || "Low";

    const mostUsed = getMostUsedSection();

    if (savedIntent) {
        console.log("Restoring saved preference:", savedIntent);

        rearrangeDashboard(savedIntent, savedUrgency);
    }
    else if (mostUsed) {
        console.log("Prioritizing most used section:", mostUsed);

        rearrangeDashboard(mostUsed, "Low");
    }
    // Restore saved study sessions when the page loads
const studyWorkspace = localStorage.getItem("preferredIntent");

if (studyWorkspace === "planner") {
    const dynamicWorkspace =
        document.getElementById("dynamicWorkspace");

    if (dynamicWorkspace) {
        dynamicWorkspace.style.display = "block";
    }

    updateWorkspace("planner");
    updateNavigation("planner");
}
});

// Student feedback elements
const helpfulBtn = document.getElementById("helpfulBtn");
const notHelpfulBtn = document.getElementById("notHelpfulBtn");
const feedbackMessage = document.getElementById("feedbackMessage");

// Save positive feedback
helpfulBtn.addEventListener("click", function () {
    if (!currentIntent) {
        feedbackMessage.textContent = "Please enter a goal first!";
        return;
    }
    localStorage.removeItem("dislikedIntent");

    localStorage.setItem("preferredIntent", currentIntent);
    localStorage.setItem("dashboardFeedback", "Helpful");

    feedbackMessage.textContent = "Thank you! We'll remember your preference.";
    console.log("Positive feedback saved:", currentIntent);
    updatePersonalizationDisplay();
});

// Save negative feedback
notHelpfulBtn.addEventListener("click", function () {
    if (!currentIntent) {
        feedbackMessage.textContent = "Please enter a goal first!";
        return;
    }

    localStorage.setItem("dislikedIntent", currentIntent);
    localStorage.removeItem("preferredIntent");
    localStorage.setItem("dashboardFeedback", "Not Helpful");

    feedbackMessage.textContent =
        "Thank you! We'll avoid prioritizing this section next time.";

    console.log("Negative feedback saved:", currentIntent);

    updatePersonalizationDisplay();
});
// Personalization dashboard elements
const savedPreference = document.getElementById("savedPreference");
const savedFeedback = document.getElementById("savedFeedback");
const resetPreferenceBtn = document.getElementById("resetPreferenceBtn");

// Display saved information

function updatePersonalizationDisplay() {
    const preference = localStorage.getItem("preferredIntent");
    const feedback = localStorage.getItem("dashboardFeedback");
    const language = localStorage.getItem("selectedLanguage") || "en";

    const translations = {
        hi: {
            attendance: "उपस्थिति",
            assignments: "असाइनमेंट",
            exams: "परीक्षाएँ",
            planner: "अध्ययन योजना",
            Helpful: "उपयोगी",
            "Not Helpful": "उपयोगी नहीं",
            none: "कोई नहीं"
        }
    };

    const t = translations[language];

    if (t) {
        savedPreference.textContent =
            preference ? (t[preference] || preference) : t.none;

        savedFeedback.textContent =
            feedback ? (t[feedback] || feedback) : t.none;
    } else {
        savedPreference.textContent = preference || "None";
        savedFeedback.textContent = feedback || "None";
    }
}


// Reset saved preferences
resetPreferenceBtn.addEventListener("click", function () {
    localStorage.removeItem("preferredIntent");
    localStorage.removeItem("dashboardFeedback");

    updatePersonalizationDisplay();

    console.log("Preferences reset successfully!");
});

// Show saved information when page loads
updatePersonalizationDisplay();
// Task Priority List
let tasks = JSON.parse(localStorage.getItem("studentTasks")) || [];

const taskInput = document.getElementById("taskInput");
const taskPriority = document.getElementById("taskPriority");
const addTaskButton = document.getElementById("addTaskButton");
const taskList = document.getElementById("taskList");
const taskFilter = document.getElementById("taskFilter");
function renderTasks() {
    taskList.innerHTML = "";

    tasks.sort(function (a, b) {
        return getPriorityOrder(a.priority) -
               getPriorityOrder(b.priority);
    });

    tasks.forEach(function (task, index) {

    const selectedFilter = taskFilter.value;

    if (selectedFilter === "Completed" && !task.completed) {
        return;
    }

    if (
        ["High", "Medium", "Low"].includes(selectedFilter) &&
        task.priority !== selectedFilter
    ) {
        return;
    }

    const li = document.createElement("li");
const checkbox = document.createElement("input");
checkbox.type = "checkbox";
checkbox.checked = task.completed || false;
if (task.completed) {
    li.style.textDecoration = "line-through";
}

checkbox.addEventListener("change", function () {
    task.completed = checkbox.checked;
    li.style.textDecoration = task.completed ? "line-through" : "none";

    localStorage.setItem(
        "studentTasks",
        JSON.stringify(tasks)
    );
});

li.appendChild(checkbox);

li.appendChild(
    document.createTextNode(
        " " + task.name + " - " + task.priority + " Priority "
    )
);
const editButton = document.createElement("button");
editButton.textContent = "Edit";

editButton.addEventListener("click", function () {
    const newName = prompt("Enter updated task name:", task.name);

    if (newName === null || newName.trim() === "") {
        return;
    }

    task.name = newName.trim();

    localStorage.setItem(
        "studentTasks",
        JSON.stringify(tasks)
    );

    renderTasks();
});

li.appendChild(editButton);

        const deleteButton = document.createElement("button");
        deleteButton.textContent = "Delete";

        deleteButton.addEventListener("click", function () {
            tasks.splice(index, 1);

            localStorage.setItem(
                "studentTasks",
                JSON.stringify(tasks)
            );

            renderTasks();
        });

        li.appendChild(deleteButton);
        taskList.appendChild(li);
    });
}
// Display previously saved tasks
renderTasks();

taskFilter.addEventListener("change", function () {
    renderTasks();
});

if (addTaskButton) {
    addTaskButton.addEventListener("click", function () {
        const taskName = taskInput.value.trim();
        const priority = taskPriority.value;

        if (taskName === "") {
            alert("Please enter a task!");
            return;
        }

        tasks.push({
            name: taskName,
            priority: priority
        });

        localStorage.setItem(
            "studentTasks",
            JSON.stringify(tasks)
        );

        renderTasks();
        taskInput.value = "";
    });
}
displayLearningActivity();
function addStudySession() {
    const subject = document.getElementById("studySubject").value.trim();
    const duration = Number(document.getElementById("studyDuration").value);

    if (subject === "" || duration <= 0) {
        alert("Please enter a subject and valid duration.");
        return;
    }

    let sessions = JSON.parse(localStorage.getItem("studySessions")) || [];

    sessions.push({
        subject: subject,
        duration: duration
    });

    localStorage.setItem("studySessions", JSON.stringify(sessions));

    renderStudySessions();

    document.getElementById("studySubject").value = "";
    document.getElementById("studyDuration").value = "";
}
function renderStudySessions() {
    const sessionList = document.getElementById("studySessionList");

    if (!sessionList) return;

    const sessions = JSON.parse(localStorage.getItem("studySessions")) || [];

    sessionList.innerHTML = "";

    sessions.forEach(function(session, index) {
        const div = document.createElement("div");
        div.className = "card";

        const checkbox = document.createElement("input");
        checkbox.type = "checkbox";
        checkbox.checked = session.completed || false;

        const subject = document.createElement("strong");
        subject.textContent = session.subject;

        const duration = document.createElement("p");
        duration.textContent = session.duration + " minutes";

        if (session.completed) {
            subject.style.textDecoration = "line-through";
        }

        checkbox.addEventListener("change", function() {
            sessions[index].completed = checkbox.checked;

            localStorage.setItem(
                "studySessions",
                JSON.stringify(sessions)
            );

            renderStudySessions();
        });

        const removeButton = document.createElement("button");
        removeButton.textContent = "Remove";

        removeButton.onclick = function() {
            sessions.splice(index, 1);
            localStorage.setItem("studySessions", JSON.stringify(sessions));
            renderStudySessions();
        };

        div.appendChild(checkbox);
        div.appendChild(subject);
        div.appendChild(duration);
        div.appendChild(removeButton);

        sessionList.appendChild(div);
    });
        updateStudyProgress();
}
function updateStudyProgress() {
    const sessions = JSON.parse(localStorage.getItem("studySessions")) || [];

    const total = sessions.length;
    const completed = sessions.filter(session => session.completed).length;
    const pending = total - completed;

    const totalMinutes = sessions.reduce(function(sum, session) {
        return sum + Number(session.duration);
    }, 0);

    document.getElementById("totalSessions").textContent = total;
    document.getElementById("completedSessions").textContent = completed;
    document.getElementById("pendingSessions").textContent = pending;
    document.getElementById("totalStudyMinutes").textContent = totalMinutes;
}