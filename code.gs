/****************************************************************************************
 * MASTER TEMPLATE v19.2 (The "Uncut" Perfect Edition)
 * * RESTORED: Full length prompts (400+ lines) for maximum detail.
 * * FIX 1: PART 2 starts STRICTLY with "4-р механизм" (No wrapper headers).
 * * FIX 2: LANGUAGE SHIELD added to ban Chinese/Japanese characters.
 * * ENGINE: AI Parser + Safe Code Math (The most robust logic).
 ****************************************************************************************/

const PRODUCT_CONFIG = {
  VERSION: "v19.2",
  COACH_NAME: "Saruulbat Coach",              
  PRODUCT_NAME: "Body Reset - Хувийн Төлөвлөгөө", 
  SHEET_NAME: "Sheet1",
  SEND_ERROR_EMAILS: true,
  
  COLUMNS: {
    NAME: 0, ID: 1, INPUT: 2, PDF: 3, STATUS: 4, 
    TOKEN: 5, TYPE: 6, DATE: 7, VER: 8, ERROR: 9
  },

  DELIVERY_MESSAGE: `🔥 Сайн уу, {{NAME}}? \n\nСаруулбат коуч байна. Чиний "Body Reset" төлөвлөгөө бэлэн боллоо. \n\nЯг одоо татаж аваад, өнөөдрөөс эхэл! 👇\n\n{{URL}}`,

  BATCH_SIZE: 3, 
  GEMINI_MODEL: "gemini-2.0-flash", 
  TEMPERATURE: 0.6, 
  IS_SPLIT_GENERATION: true, 
  START_MARKER: "PART 1", 

  PROMPTS: {
    // 1. DATA EXTRACTION PROMPT (AI acts as a Reader)
    EXTRACTOR: `
      You are a Data Extraction API. 
      Read the user's raw input below and extract key fitness data into a strict JSON format.
      The input might be numbered (1. 29) or just text. You must understand context.
      
      RAW INPUT:
      "{{RAW_DATA}}"

      REQUIRED JSON FORMAT:
      {
        "age": Number (e.g. 29),
        "gender": String ("male" or "female"),
        "weight": Number (current weight in kg),
        "goal_weight": Number (target weight if mentioned, else same as weight),
        "height": Number (cm),
        "meals": String (e.g. "1-2 times"),
        "exercise": String (e.g. "None"),
        "water": String (e.g. "1 liter"),
        "sleep": String (e.g. "7 hours"),
        "stress": String (e.g. "8/10")
      }
      RETURN ONLY JSON. NO MARKDOWN.
    `,

    // 2. REPORT GENERATION PROMPTS (DETAILED)
    SYSTEM_ROLE: `
      You are "Saruulbat", a Fitness Coach. Persona: **WITTY, BRUTAL, HIGH ENERGY**.
      
      >>> ⛔ LANGUAGE SHIELD (CRITICAL):
      1. **MONGOLIAN ONLY**: Write 100% in Mongolian Cyrillic. 
      2. **NO FOREIGN CHARACTERS**: ABSOLUTELY NO Chinese (汉字), Japanese (Kanji), or Korean. 
         - Bad: "Сахилга бат (規律)" 
         - Good: "Сахилга бат 🛑"
      3. **NO ENGLISH HEADERS**: Headers must be Mongolian.

      >>> RULES:
      1. **USE METRICS**: Do not invent BMR/Water. Use the values I give you.
      2. **FORMAT**: One empty line after every header. Bullet points.
      3. **TONE**: Motivational but Aggressive ("Tough Love"). Use Masculine Emojis (🔥, 💀, 🦍, ⚡).
    `,

    FITNESS: {
      // --- PART 1 ---
      PART_1: `
I. ROLE: {{ROLE}}
II. CLIENT: {{NAME}}
III. DATA: 
   - **USER HABITS**:
     * Meals: {{MEALS}} | Sleep: {{SLEEP}} | Exercise: {{EXERCISE}} | Water: {{USER_WATER}} | Stress: {{STRESS}}
   - **CALCULATED METRICS**:
     * BMR: {{CALC_BMR}} kcal | TDEE: {{CALC_TDEE}} kcal
     * Water Goal: {{CALC_WATER}} L
     * Strategy: {{CALC_STRATEGY}}
     * Skinny Fat: {{SKINNY_FAT}}
IV. TASK: Write PART 1.

V. STRUCTURE:
   **INTRODUCTION (ЭНЭ БАЛИАР ЗУРШЛАА ХАЯ!)**: 
      - Wake-up call. "Сайн уу, [Name]! Тооцоолол дууслаа. 🛑"
      - Roast them a bit. If Skinny Fat, call them out.

   **I. БОДИТ БАЙДАЛ (REALITY CHECK)**:
      - List habits with BRUTAL comments + Emojis.
      - Example: "• Ус: 1 литр (Хатаж үхэх гээ юу? 🌵)"

   **II. БИЕ МАХБОДИЙН ШИНЖИЛГЭЭ**:
      - **1-р механизм: БОДИСЫН СОЛИЛЦОО 🩸**: Explain BMR ({{CALC_BMR}}) & TDEE. Use metaphors (Engine/Fuel).
      - **2-р механизм: КАЛОРИЙН ТЭНЦЭЛ ⚖️**: Explain {{CALC_STRATEGY}}. Cut vs Bulk biology.
      - **3-р механизм: СТРЕСС 🤯**: Analyze stress level. Cortisol vs Testosterone.

VI. INSTRUCTION: Write 1500 words. USE PROVIDED NUMBERS. NO CHINESE CHARACTERS.
`,
      
      // --- PART 2 (FIXED HEADER) ---
      PART_2: `
I. ROLE: {{ROLE}}
II. CLIENT: {{NAME}}
III. DATA: Sleep: {{SLEEP}}, Exercise: {{EXERCISE}}
IV. TASK: Write PART 2.

V. STRUCTURE (START DIRECTLY WITH MECHANISM 4):
   **4-р механизм: НОЙРНЫ ЧАНАР 😴**: 
      - Analyze sleep. Explain Testosterone & Recovery.
      - "Эр хүн шиг унт! 🦍"

   **5-р механизм: ДАСГАЛ ХӨДӨЛГӨӨН 🏋️‍♂️**: 
      - Analyze exercise. Explain Muscle Atrophy (Хатингаршил).
      - "Булчингаа мэдэр! ⚡"

   **III. СЭТГЭЛ ЗҮЙН БЭЛТГЭЛ 🧠**:
      - Warrior mindset. Why most people fail.
      - Discipline > Motivation.

VI. INSTRUCTION: Write 1500 words. START DIRECTLY WITH "4-р механизм". NO WRAPPER HEADER. NO KANJI.
`,

      // --- PART 3 ---
      PART_3: `
I. ROLE: {{ROLE}}
II. CLIENT: {{NAME}}
III. MATH: Water Goal = {{CALC_WATER}} Liters.
IV. TASK: Write PART 3.

V. STRUCTURE:
   **IV. 7 ХОНОГИЙН "СЭХЭЭН АМЬДРУУЛАХ" ТӨЛӨВЛӨГӨӨ (NO MERCY EDITION) 📅**:
      - **INSTRUCTION**: Write a detailed plan for Day 1 to Day 7.
      - **TONE**: Every day must start with a "Wake up call". Use emojis (🔥, 🦍, ⚡).
      - **EXERCISES**: Keep them SIMPLE (Squats, Pushups, Plank) but make the description INTENSE.

      - **FORMATTING RULE (CRITICAL)**: You MUST leave one empty line between "Өглөө", "Өдөр", and "Орой" sections. Do NOT clump them together.

      - **FORMAT FOR EACH DAY (Follow this layout exactly):**
        
        ### **[DAY X]: [THEME NAME]** (e.g., "Day 1: The Shock")
       
        🌅 **Өглөө (Morning)**: 
             - Command: "Jump out of bed! No snoozing."
             - Hydration: "Drink 500ml water immediately."
        
        ☀️ **Өдөр (Day)**: 
             - Activity: "Walk 30 mins. Take the stairs."
             - Food: "Eat Protein."
        
        🌙 **Орой (The Work)**: 
             - **Exercises**: List specific reps (e.g., "15 Squats, 10 Pushups").
             - **Motivation**: "Feel the burn!"
             - **Sleep**: "Phone away. Sleep 8 hours."
        
        ____________________

      - **Hydration Reminder**: "Өдөрт яг {{CALC_WATER}} литр ус уух ёстой. Уухгүй бол чи хатна!"

   **V. ЭЦСИЙН ЗӨВЛӨГӨӨ (THE FINAL PUSH) 🏁**:
      - A passionate, emotional closing speech about Discipline vs Motivation.
      - "Чи чадна. Гэхдээ зөвхөн хөдөлмөрлөвөл."
      - Sign off: "Таны Коуч: Саруулбат 👊".

VI. INSTRUCTION: Write 2000 words. MAKE THE PLAN ACTIONABLE. MONGOLIAN CYRILLIC ONLY.
`
    }
  }
};

function getProperty(key) {
  const val = PropertiesService.getScriptProperties().getProperty(key);
  if (!val) throw new Error(`MISSING SCRIPT PROPERTY: ${key}`);
  return val;
}

function main() {
  const lock = LockService.getScriptLock();
  if (!lock.tryLock(10000)) return;

  try {
    const sheet = SpreadsheetApp.getActiveSpreadsheet().getSheetByName(PRODUCT_CONFIG.SHEET_NAME);
    const rows = sheet.getDataRange().getValues();
    let processedCount = 0;
    
    const KEYS = {
      GEMINI: getProperty("GEMINI_API_KEY"),
      MANYCHAT: getProperty("MANYCHAT_API_TOKEN"),
      TEMPLATE: getProperty("TEMPLATE_ID")
    };

    const COLS = PRODUCT_CONFIG.COLUMNS; 

    for (let i = 1; i < rows.length; i++) {
      if (processedCount >= PRODUCT_CONFIG.BATCH_SIZE) break;

      const row = rows[i];
      const name = row[COLS.NAME];        
      const contactID = row[COLS.ID];   
      const inputData = String(row[COLS.INPUT]); 
      const status = row[COLS.STATUS];      
      
      const pdfCell = sheet.getRange(i + 1, COLS.PDF + 1);
      const statusCell = sheet.getRange(i + 1, COLS.STATUS + 1);
      const errorCell = sheet.getRange(i + 1, COLS.ERROR + 1);
      const tokenCell = sheet.getRange(i + 1, COLS.TOKEN + 1);
      const typeCell = sheet.getRange(i + 1, COLS.TYPE + 1);
      const dateCell = sheet.getRange(i + 1, COLS.DATE + 1);
      const verCell = sheet.getRange(i + 1, COLS.VER + 1);

      if (!name || !inputData || (status && String(status) === "DONE") || String(status).includes("EXPIRED") || status === "Processing...") continue;

      statusCell.setValue("Processing...");
      SpreadsheetApp.flush(); 

      try {
        console.log(`Processing user: ${name}`);
        const fullName = String(name);
        const firstNameOnly = fixMongolianName(fullName.split(" ")[0]); 

        // 1. AI PARSER: Extract clean data first (The Smart Step)
        const cleanData = extractDataWithAI(inputData, KEYS.GEMINI);
        
        // 2. MATH ENGINE: Calculate using AI's clean numbers
        const metrics = calculateMetricsFromJSON(cleanData);

        // 3. REPORT GENERATION
        let reportResult = generateReport3Parts(firstNameOnly, metrics, KEYS.GEMINI);
        let reportText = reportResult.text;
        let tokenUsage = reportResult.usage;

        let pdfUrl = createPdfFromTemplate(fullName, reportText, KEYS.TEMPLATE);
        sendToManyChat(contactID, pdfUrl, firstNameOnly, KEYS.MANYCHAT);

        const now = new Date();
        const formattedDate = Utilities.formatDate(now, Session.getScriptTimeZone(), "yyyy-MM-dd HH:mm");

        pdfCell.setValue(pdfUrl); 
        tokenCell.setValue(tokenUsage);
        typeCell.setValue(metrics.CALC_STRATEGY.split(" ")[0]); 
        dateCell.setValue(formattedDate);   
        verCell.setValue(PRODUCT_CONFIG.VERSION);  
        
        statusCell.setValue("DONE");        
        errorCell.setValue(""); 
        
        processedCount++;

      } catch (err) {
        if (err.message === "24H_LIMIT_EXCEEDED") {
          console.warn(`Skipped ${name}: 24h limit.`);
          statusCell.setValue("EXPIRED (24h)");
          errorCell.setValue("24 цаг хэтэрсэн.");
        } else {
          console.error(`Error for ${name}: ${err}`);
          statusCell.setValue("ERROR"); 
          errorCell.setValue(err.toString()); 
          sendErrorEmail(name, err.toString());
        }
      }
    }
  } catch (e) {
    sendErrorEmail("SYSTEM_CRITICAL", e.toString());
  } finally {
    lock.releaseLock();
  }
}

// --- STEP 1: AI EXTRACTION FUNCTION ---
function extractDataWithAI(rawInput, apiKey) {
  const prompt = PRODUCT_CONFIG.PROMPTS.EXTRACTOR.replace("{{RAW_DATA}}", rawInput);
  
  // Use very low temp (0.1) for precision
  const result = callGeminiAPI(prompt, apiKey, 0.1); 
  let jsonString = result.text.replace(/```json/g, "").replace(/```/g, "").trim();
  
  try {
    const data = JSON.parse(jsonString);
    return data; 
  } catch (e) {
    console.error("JSON Parse Error:", jsonString);
    return {}; // Fallback
  }
}

// --- STEP 2: MATH ENGINE (Uses Clean JSON) ---
function calculateMetricsFromJSON(data) {
  const age = data.age || 30;
  const weight = data.weight || 70;
  const height = data.height || 170;
  const goalWeight = data.goal_weight || weight;
  const isMale = (data.gender && (data.gender.toLowerCase().includes("male") || data.gender.toLowerCase().includes("эр")));
  
  // 1. Water
  let water = (weight * 0.033).toFixed(1);
  if (parseFloat(water) < 2.5) water = "2.5";

  // 2. BMR (Mifflin-St Jeor)
  let bmr = (10 * weight) + (6.25 * height) - (5 * age);
  bmr += isMale ? 5 : -161;

  // 3. TDEE
  let activityFactor = 1.2;
  const ex = (data.exercise || "").toLowerCase();
  if (ex.includes("1") || ex.includes("2") || ex.includes("light")) activityFactor = 1.375;
  if (ex.includes("3") || ex.includes("moderate")) activityFactor = 1.55;
  if (ex.includes("5") || ex.includes("heavy")) activityFactor = 1.725;
  
  const tdee = Math.round(bmr * activityFactor);

  // 4. Strategy
  const heightM = height / 100;
  const bmi = weight / (heightM * heightM);
  let strategy = "ХЭВИЙН ЖИНГЭЭ БАРИХ";
  
  if (goalWeight < weight) strategy = "ЖИН ХАСАХ (Өөх шатаах)";
  else if (goalWeight > weight) strategy = "ЖИН НЭМЭХ (Булчин барих)";
  else {
      if (bmi > 25) strategy = "ЖИН ХАСАХ (BMI Өндөр)";
      else if (bmi < 18.5) strategy = "ЖИН НЭМЭХ (BMI Бага)";
  }

  // 5. Skinny Fat Logic
  let isSkinnyFat = "NO";
  if (bmi > 18.5 && bmi < 25 && activityFactor === 1.2) isSkinnyFat = "YES";

  return {
    CALC_BMR: Math.round(bmr),
    CALC_TDEE: tdee,
    CALC_WATER: water,
    CALC_STRATEGY: strategy,
    SKINNY_FAT: isSkinnyFat,
    // Pass raw strings for commentary
    MEALS: data.meals || "Unsure",
    SLEEP: data.sleep || "Unsure",
    EXERCISE: data.exercise || "None",
    USER_WATER: data.water || "Unknown",
    STRESS: data.stress || "Unknown"
  };
}

// --- STEP 3: REPORT GENERATION ---
function generateReport3Parts(userName, metrics, apiKey) {
  const templateSet = PRODUCT_CONFIG.PROMPTS.FITNESS;
  
  const variables = { 
    "{{ROLE}}": PRODUCT_CONFIG.PROMPTS.SYSTEM_ROLE, 
    "{{NAME}}": userName, 
    "{{CALC_BMR}}": metrics.CALC_BMR,
    "{{CALC_TDEE}}": metrics.CALC_TDEE,
    "{{CALC_WATER}}": metrics.CALC_WATER,
    "{{CALC_STRATEGY}}": metrics.CALC_STRATEGY,
    "{{SKINNY_FAT}}": metrics.SKINNY_FAT,
    "{{MEALS}}": metrics.MEALS,
    "{{SLEEP}}": metrics.SLEEP,
    "{{EXERCISE}}": metrics.EXERCISE,
    "{{USER_WATER}}": metrics.USER_WATER,
    "{{STRESS}}": metrics.STRESS
  };

  let p1 = templateSet.PART_1;
  for (const [k, v] of Object.entries(variables)) p1 = p1.split(k).join(v);
  let r1 = callGeminiAPI(p1, apiKey, 0.7);

  let p2 = templateSet.PART_2;
  for (const [k, v] of Object.entries(variables)) p2 = p2.split(k).join(v);
  let r2 = callGeminiAPI(p2, apiKey, 0.7);

  let p3 = templateSet.PART_3;
  for (const [k, v] of Object.entries(variables)) p3 = p3.split(k).join(v);
  let r3 = callGeminiAPI(p3, apiKey, 0.7);

  return { 
    text: r1.text + "\n\n" + r2.text + "\n\n" + r3.text, 
    usage: (r1.usage||0) + (r2.usage||0) + (r3.usage||0)
  };
}

function callGeminiAPI(prompt, apiKey, temp) {
  const model = PRODUCT_CONFIG.GEMINI_MODEL;
  const url = `https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent?key=${apiKey}`;
  const payload = {
    "contents": [{ "parts": [{ "text": prompt }] }],
    "generationConfig": { "temperature": temp, "maxOutputTokens": 8192, "frequencyPenalty": 0.5, "presencePenalty": 0.3 }
  };
  const res = UrlFetchApp.fetch(url, { "method": "post", "contentType": "application/json", "payload": JSON.stringify(payload), "muteHttpExceptions": true });
  const json = JSON.parse(res.getContentText());
  if (json.candidates && json.candidates[0].content) return { text: json.candidates[0].content.parts[0].text, usage: json.usageMetadata ? json.usageMetadata.totalTokenCount : 0 };
  throw new Error("No content generated.");
}

function fixMongolianName(latinName) {
  if (!latinName) return "Залуу минь";
  let name = latinName.toLowerCase().trim();
  name = name.replace("munkh", "мөнх"); name = name.replace("sukh", "сүх");
  name = name.replace("bat", "бат"); name = name.replace("erdene", "эрдэнэ");
  name = name.replace("bold", "болд");
  if (/[a-z]/.test(name)) return latinName; 
  return name.charAt(0).toUpperCase() + name.slice(1);
}

function createPdfFromTemplate(name, content, templateId) {
  const copyId = DriveApp.getFileById(templateId).makeCopy(`${name} - ${PRODUCT_CONFIG.PRODUCT_NAME}`).getId();
  const doc = DocumentApp.openById(copyId);
  const body = doc.getBody();
  
  body.replaceText("{{name}}", name); 
  body.replaceText("{{NAME}}", name); 
  
  let cleanText = content.replace(/\*\*/g, "").replace(/^#+\s/gm, "").replace(/^\s*[\*\-]\s+/gm, "").replace(/\r\n/g, "\n").replace(/\n{3,}/g, "\n\n").replace(/PART \d:.*?\n/g, "");
  body.replaceText("{{report}}", cleanText);

  const paragraphs = body.getParagraphs();
  for (let p of paragraphs) {
    if (p.getText().length > 50) p.setAlignment(DocumentApp.HorizontalAlignment.JUSTIFY);
    p.setLineSpacing(1.5);
    p.setSpacingAfter(10); 
  }
  doc.saveAndClose();

  const pdfBlob = DriveApp.getFileById(copyId).getAs('application/pdf');
  const pdfFile = DriveApp.createFile(pdfBlob);
  pdfFile.setName(`${name} - ${PRODUCT_CONFIG.PRODUCT_NAME}.pdf`);
  pdfFile.setSharing(DriveApp.Access.ANYONE_WITH_LINK, DriveApp.Permission.VIEW);
  DriveApp.getFileById(copyId).setTrashed(true);
  return pdfFile.getUrl();
}

function sendToManyChat(subscriberId, pdfUrl, name, token) {
  const url = "https://api.manychat.com/fb/sending/sendContent";
  const payload = {
    "subscriber_id": String(subscriberId).trim(), 
    "data": { "version": "v2", "content": { "messages": [{ "type": "text", "text": PRODUCT_CONFIG.DELIVERY_MESSAGE.replace("{{NAME}}", name).replace("{{URL}}", pdfUrl) }] } }
  };
  
  const res = UrlFetchApp.fetch(url, { "method": "post", "headers": { "Authorization": "Bearer " + token, "Content-Type": "application/json" }, "payload": JSON.stringify(payload), "muteHttpExceptions": true });
  
  const body = res.getContentText();
  if (res.getResponseCode() === 200) return true;
  if (body.includes("last interaction was over") || body.includes("window")) throw new Error("24H_LIMIT_EXCEEDED");
  throw new Error(`ManyChat Error: ${body}`);
}

function sendErrorEmail(name, errorMsg) {
  if (PRODUCT_CONFIG.SEND_ERROR_EMAILS) {
    const adminEmail = getProperty("ADMIN_EMAIL");
    if(adminEmail) MailApp.sendEmail(adminEmail, `Error: ${PRODUCT_CONFIG.PRODUCT_NAME}`, `User: ${name}\nError: ${errorMsg}`);
  }
}
