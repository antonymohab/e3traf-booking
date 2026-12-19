/* ============================================================================
   TEST MEMBER DATA — NOT REAL MEMBERS
   ----------------------------------------------------------------------------
   Every person below is made up: invented names and made-up mobile numbers
   (010/011/012/015 followed by 000000NN). It is here so the "find yourself
   before booking" step can be tried on the phone. Nothing is sent to a server
   and there is no database.

   To swap in the real list later: replace the `list` array (or point
   window.E3TRAF_MEMBERS.list at an API result). Nothing else has to change —
   index.html only reads name, phone, status, photo, services, renewalDays.

   One member:
     id            short stable id
     name          {en, ar}          as the person is known in church
     phone         "+20..."          E.164; the phone is the identity key
     status        {type:"student"|"work", en, ar}   school/university or job
     photo         URL or data: URI; empty string = initials avatar
     services      [{en, ar}]        which services he is in
     renewalDays   number            how often he is due to come back (abouna side)
     notes         string            free notes (abouna side, never shown to the person)
     addedAt       "YYYY-MM-DD"
   ============================================================================ */
window.E3TRAF_MEMBERS = {
  demo: true,
  updated: "2026-12-19",
  list: [
    {id:"m01", name:{en:"Tony Mohab", ar:"توني مهاب"}, phone:"+201000000001",
     status:{type:"work", en:"Accountant", ar:"محاسب"},
     photo:"", services:[{en:"Sunday school", ar:"خدام ابتدائي"}], renewalDays:30, notes:"", addedAt:"2026-12-19"},
    {id:"m02", name:{en:"Tony Atef", ar:"توني عاطف"}, phone:"+201100000002",
     status:{type:"student", en:"Engineering, 2nd year", ar:"كلية هندسة، سنة تانية"},
     photo:"", services:[{en:"High school", ar:"خدام ثانوي"}], renewalDays:30, notes:"", addedAt:"2026-12-19"},
    {id:"m03", name:{en:"Mina Adel", ar:"مينا عادل"}, phone:"+201200000003",
     status:{type:"work", en:"Software engineer", ar:"مهندس برمجيات"},
     photo:"", services:[{en:"University", ar:"خدام جامعيين"}], renewalDays:45, notes:"", addedAt:"2026-12-19"},
    {id:"m04", name:{en:"Bishoy Samir", ar:"بيشوي سمير"}, phone:"+201500000004",
     status:{type:"student", en:"Pharmacy, 3rd year", ar:"كلية صيدلة، سنة تالتة"},
     photo:"", services:[{en:"Preparatory", ar:"خدام إعدادي"}], renewalDays:30, notes:"", addedAt:"2026-12-19"},
    {id:"m05", name:{en:"Kirollos Magdy", ar:"كيرلس مجدي"}, phone:"+201000000005",
     status:{type:"work", en:"Pharmacist", ar:"صيدلي"},
     photo:"", services:[{en:"High school", ar:"خدام ثانوي"}], renewalDays:60, notes:"", addedAt:"2026-12-19"},
    {id:"m06", name:{en:"Marina Gerges", ar:"مارينا جرجس"}, phone:"+201100000006",
     status:{type:"student", en:"Commerce, 1st year", ar:"كلية تجارة، سنة أولى"},
     photo:"", services:[{en:"Preparatory", ar:"خدام إعدادي"}], renewalDays:30, notes:"", addedAt:"2026-12-19"},
    {id:"m07", name:{en:"Mariam Nagy", ar:"مريم ناجي"}, phone:"+201200000007",
     status:{type:"work", en:"Arabic teacher", ar:"مدرسة لغة عربية"},
     photo:"", services:[{en:"Sunday school", ar:"خدام ابتدائي"}], renewalDays:30, notes:"", addedAt:"2026-12-19"},
    {id:"m08", name:{en:"Andrew Fady", ar:"أندرو فادي"}, phone:"+201500000008",
     status:{type:"student", en:"Computers, 4th year", ar:"كلية حاسبات، سنة رابعة"},
     photo:"", services:[{en:"University", ar:"خدام جامعيين"}], renewalDays:45, notes:"", addedAt:"2026-12-19"},
    {id:"m09", name:{en:"Yostina Ramy", ar:"يوستينا رامي"}, phone:"+201000000009",
     status:{type:"work", en:"Accountant", ar:"محاسبة"},
     photo:"", services:[{en:"Sunday school", ar:"خدام ابتدائي"}], renewalDays:30, notes:"", addedAt:"2026-12-19"},
    {id:"m10", name:{en:"Philopater Ashraf", ar:"فيلوباتير أشرف"}, phone:"+201100000010",
     status:{type:"student", en:"Medicine, 5th year", ar:"كلية طب، سنة خامسة"},
     photo:"", services:[{en:"University", ar:"خدام جامعيين"}], renewalDays:45, notes:"", addedAt:"2026-12-19"},
    {id:"m11", name:{en:"Mari Magued", ar:"ماري ماجد"}, phone:"+201200000011",
     status:{type:"work", en:"Bank employee", ar:"موظفة بنك"},
     photo:"", services:[{en:"Sunday school", ar:"خدام ابتدائي"}], renewalDays:30, notes:"", addedAt:"2026-12-19"},
    {id:"m12", name:{en:"Emad Sobhy", ar:"عماد صبحي"}, phone:"+201500000012",
     status:{type:"work", en:"Electrician", ar:"كهربائي"},
     photo:"", services:[], renewalDays:60, notes:"", addedAt:"2026-12-19"},
    {id:"m13", name:{en:"David Shawky", ar:"ديفيد شوقي"}, phone:"+201000000013",
     status:{type:"student", en:"Fine arts", ar:"كلية فنون جميلة"},
     photo:"", services:[{en:"University", ar:"خدام جامعيين"}], renewalDays:30, notes:"", addedAt:"2026-12-19"},
    {id:"m14", name:{en:"Antonios Nagy", ar:"أنطونيوس ناجي"}, phone:"+201100000014",
     status:{type:"work", en:"Lawyer", ar:"محامي"},
     photo:"", services:[{en:"Bible study", ar:"دراسة كتاب"}], renewalDays:60, notes:"", addedAt:"2026-12-19"},
    {id:"m15", name:{en:"Mina Mohab", ar:"مينا مهاب"}, phone:"+201200000015",
     status:{type:"student", en:"Engineering, 3rd year", ar:"كلية هندسة، سنة تالتة"},
     photo:"", services:[{en:"University", ar:"خدام جامعيين"}], renewalDays:30, notes:"", addedAt:"2026-12-19"},
    {id:"m16", name:{en:"Gerges Fayez", ar:"جرجس فايز"}, phone:"+201500000016",
     status:{type:"work", en:"Shop owner", ar:"تاجر"},
     photo:"", services:[], renewalDays:90, notes:"", addedAt:"2026-12-19"},
    {id:"m17", name:{en:"Ramy Safwat", ar:"رامي صفوت"}, phone:"+201000000017",
     status:{type:"student", en:"Languages, 2nd year", ar:"كلية ألسن، سنة تانية"},
     photo:"", services:[{en:"University", ar:"خدام جامعيين"}], renewalDays:30, notes:"", addedAt:"2026-12-19"},
    {id:"m18", name:{en:"Sara Ibrahim", ar:"سارة إبراهيم"}, phone:"+201100000018",
     status:{type:"work", en:"Pharmacist", ar:"صيدلانية"},
     photo:"", services:[{en:"Sunday school", ar:"خدام ابتدائي"}], renewalDays:30, notes:"", addedAt:"2026-12-19"},
    {id:"m19", name:{en:"Nora Michael", ar:"نورا ميشيل"}, phone:"+201200000019",
     status:{type:"student", en:"Media, 1st year", ar:"كلية إعلام، سنة أولى"},
     photo:"", services:[{en:"Preparatory", ar:"خدام إعدادي"}], renewalDays:30, notes:"", addedAt:"2026-12-19"},
    {id:"m20", name:{en:"Mina Samir", ar:"مينا سمير"}, phone:"+201500000020",
     status:{type:"work", en:"Office employee", ar:"موظف"},
     photo:"", services:[{en:"High school", ar:"خدام ثانوي"}], renewalDays:45, notes:"", addedAt:"2026-12-19"},
    {id:"m21", name:{en:"Bishoy Refaat", ar:"بيشوي رفعت"}, phone:"+201000000021",
     status:{type:"student", en:"Law, 4th year", ar:"كلية حقوق، سنة رابعة"},
     photo:"", services:[{en:"University", ar:"خدام جامعيين"}], renewalDays:60, notes:"", addedAt:"2026-12-19"},
    {id:"m22", name:{en:"Hala Magdy", ar:"هالة مجدي"}, phone:"+201100000022",
     status:{type:"work", en:"Engineer", ar:"مهندسة"},
     photo:"", services:[{en:"Sunday school", ar:"خدام ابتدائي"}], renewalDays:30, notes:"", addedAt:"2026-12-19"},
    {id:"m23", name:{en:"Kirollos Sherif", ar:"كيرلس شريف"}, phone:"+201200000023",
     status:{type:"student", en:"Secondary school", ar:"ثانوي عام"},
     photo:"", services:[{en:"High school", ar:"خدام ثانوي"}], renewalDays:30, notes:"", addedAt:"2026-12-19"},
    {id:"m24", name:{en:"Mark Atef", ar:"مارك عاطف"}, phone:"+201500000024",
     status:{type:"work", en:"Graphic designer", ar:"مصمم جرافيك"},
     photo:"", services:[{en:"Bible study", ar:"دراسة كتاب"}], renewalDays:45, notes:"", addedAt:"2026-12-19"}
  ]
};
