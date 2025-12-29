"use client";

import { useState, useEffect } from "react";
import { useForm, Controller } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import axios from "axios";
import toast from "react-hot-toast";
import { useRouter } from "next/navigation";
import { FaArrowRight, FaMobileAlt, FaLock, FaCalendarAlt } from "react-icons/fa";
import Link from "next/link";
import DatePicker from "react-datepicker";
import "react-datepicker/dist/react-datepicker.css";
import { transliterateArToEn, transliterateEnToAr } from "@/lib/transliteration";

const nationalities = [
  "فلسطيني",
  "أردني",
  "مصري",
  "سعودي",
  "سوري",
  "لبناني",
  "عراقي",
  "كويتي",
  "قطري",
  "إماراتي",
  "بحريني",
  "عماني",
  "يمني",
  "أمريكي",
  "بريطاني",
  "فرنسي",
  "ألماني",
  "كندي",
  "أسترالي",
  "تركي",
  "أخرى"
];

const jobTitles = [
  "موظف",
  "طالب",
  "أعمال حرة",
  "ربة منزل",
  "متقاعد",
  "مهندس",
  "طبيب",
  "معلم",
  "تاجر",
  "محاسب",
  "محامي",
  "عاطل عن العمل",
  "أخرى"
];

// Updated schema with all requested fields
const schema = z.object({
  // Document Info
  idNumber: z.string().min(9, "ID Number must be at least 9 digits"),
  documentType: z.enum(["ID", "Passport"]),
  dateOfIssue: z.string().optional(),
  placeOfIssue: z.string().optional(),

  // Arabic Name
  firstNameAr: z.string().min(2, "Required"),
  secondNameAr: z.string().min(2, "Required"),
  thirdNameAr: z.string().min(2, "Required"),
  lastNameAr: z.string().min(2, "Required"),
  motherNameAr: z.string().min(2, "Required"),

  // English Name & Birth Place
  firstNameEn: z.string().min(2, "Required"),
  secondNameEn: z.string().min(2, "Required"),
  thirdNameEn: z.string().min(2, "Required"),
  lastNameEn: z.string().min(2, "Required"),
  placeOfBirthEn: z.string().min(2, "Required"),

  // Personal Details
  dateOfBirth: z.string().refine((date) => new Date(date).toString() !== 'Invalid Date', { message: "Valid date required" }),
  gender: z.enum(["Male", "Female"]),
  nationality: z.string().min(2, "Required"),
  jobPosition: z.string().min(2, "Required"),
  preferredLanguage: z.enum(["Arabic", "English"]),

  // Address & Location
  city: z.string().min(2, "Required"),
  region: z.string().min(2, "Required"),
  address: z.string().optional(),
  permanentAddress: z.string().min(5, "Required"),
  residence: z.string().optional(),

  // Contact & Wallet
  phone: z.string().regex(/^05(6|9)\d{7}$/, "Must be a valid Jawwal (059) or Ooredoo (056) number"), // Wallet Number
  mobileNumber: z.string().optional(), // Contact Number
  email: z.string().email("Invalid email").optional().or(z.literal("")),
  type: z.enum(["Personal", "Business", "Permanent"]),
  balance: z.number().min(0, "Balance cannot be negative"),
});

type FormData = z.infer<typeof schema>;

export default function RegisterPage() {
  const router = useRouter();
  const [step, setStep] = useState<1 | 2 | 3 | 4>(1); // 1: Phone, 2: OTP, 3: Details, 4: Review & Upload
  const [phone, setPhone] = useState("");
  const [otp, setOtp] = useState("");
  const [generatedOtp, setGeneratedOtp] = useState("");
  const [idAttachment, setIdAttachment] = useState<File | null>(null);
  const [personalPhoto, setPersonalPhoto] = useState<File | null>(null);
  const [idAttachmentPreview, setIdAttachmentPreview] = useState<string | null>(null);
  const [personalPhotoPreview, setPersonalPhotoPreview] = useState<string | null>(null);
  const [attachmentPhone, setAttachmentPhone] = useState<string>("");
  const [suggestions, setSuggestions] = useState({
    cities: [] as string[],
    regions: [] as string[],
    placesOfIssue: [] as string[],
    placesOfBirth: [] as string[],
    residences: [] as string[],
    firstNamesAr: [] as string[],
    secondNamesAr: [] as string[],
    thirdNamesAr: [] as string[],
    lastNamesAr: [] as string[],
    motherNamesAr: [] as string[],
    firstNamesEn: [] as string[],
    secondNamesEn: [] as string[],
    thirdNamesEn: [] as string[],
    lastNamesEn: [] as string[],
    permanentAddresses: [] as string[]
  });
  
  const { register, handleSubmit, setValue, watch, getValues, reset, control, trigger, formState: { errors, dirtyFields } } = useForm<FormData>({
    resolver: zodResolver(schema),
    defaultValues: {
      documentType: "ID",
      gender: "Male",
      type: "Personal",
      balance: 0,
      preferredLanguage: "Arabic"
    }
  });

  // Load state from localStorage on mount
  useEffect(() => {
    // Fetch suggestions
    axios.get("/api/suggestions").then(res => {
      setSuggestions(res.data);
    }).catch(err => console.error("Failed to load suggestions", err));

    const savedState = localStorage.getItem("walletRegistrationState");
    if (savedState) {
      try {
        const parsed = JSON.parse(savedState);
        if (parsed.step) setStep(parsed.step as 1 | 2 | 3 | 4);
        if (parsed.phone) setPhone(parsed.phone);
        if (parsed.generatedOtp) setGeneratedOtp(parsed.generatedOtp);
        if (parsed.formData) {
          reset(parsed.formData);
        }
        if (parsed.attachmentPhone === parsed.phone) {
          if (parsed.idAttachmentPreview) setIdAttachmentPreview(parsed.idAttachmentPreview);
          if (parsed.personalPhotoPreview) setPersonalPhotoPreview(parsed.personalPhotoPreview);
          if (parsed.attachmentPhone) setAttachmentPhone(parsed.attachmentPhone);
        }
      } catch (e) {
        console.error("Failed to load state", e);
      }
    }
  }, [reset]);

  // Save state to localStorage on change
  const formData = watch();
  useEffect(() => {
    const state = {
      step,
      phone,
      generatedOtp,
      formData,
      idAttachmentPreview,
      personalPhotoPreview,
      attachmentPhone
    };
    localStorage.setItem("walletRegistrationState", JSON.stringify(state));
  }, [step, phone, generatedOtp, formData, idAttachmentPreview, personalPhotoPreview, attachmentPhone]);

  // Watch fields for auto-transliteration
  const firstNameAr = watch("firstNameAr");
  const secondNameAr = watch("secondNameAr");
  const thirdNameAr = watch("thirdNameAr");
  const lastNameAr = watch("lastNameAr");

  const firstNameEn = watch("firstNameEn");
  const secondNameEn = watch("secondNameEn");
  const thirdNameEn = watch("thirdNameEn");
  const lastNameEn = watch("lastNameEn");
  const placeOfBirthEn = watch("placeOfBirthEn");

  // Auto-fill English from Arabic
  useEffect(() => {
    if (firstNameAr && dirtyFields.firstNameAr && !dirtyFields.firstNameEn) setValue("firstNameEn", transliterateArToEn(firstNameAr));
  }, [firstNameAr, setValue, dirtyFields.firstNameEn, dirtyFields.firstNameAr]);

  useEffect(() => {
    if (secondNameAr && dirtyFields.secondNameAr && !dirtyFields.secondNameEn) setValue("secondNameEn", transliterateArToEn(secondNameAr));
  }, [secondNameAr, setValue, dirtyFields.secondNameEn, dirtyFields.secondNameAr]);

  useEffect(() => {
    if (thirdNameAr && dirtyFields.thirdNameAr && !dirtyFields.thirdNameEn) setValue("thirdNameEn", transliterateArToEn(thirdNameAr));
  }, [thirdNameAr, setValue, dirtyFields.thirdNameEn, dirtyFields.thirdNameAr]);

  useEffect(() => {
    if (lastNameAr && dirtyFields.lastNameAr && !dirtyFields.lastNameEn) setValue("lastNameEn", transliterateArToEn(lastNameAr));
  }, [lastNameAr, setValue, dirtyFields.lastNameEn, dirtyFields.lastNameAr]);

  // Auto-fill Arabic from English
  useEffect(() => {
    if (firstNameEn && dirtyFields.firstNameEn && !dirtyFields.firstNameAr) setValue("firstNameAr", transliterateEnToAr(firstNameEn));
  }, [firstNameEn, setValue, dirtyFields.firstNameAr, dirtyFields.firstNameEn]);

  useEffect(() => {
    if (secondNameEn && dirtyFields.secondNameEn && !dirtyFields.secondNameAr) setValue("secondNameAr", transliterateEnToAr(secondNameEn));
  }, [secondNameEn, setValue, dirtyFields.secondNameAr, dirtyFields.secondNameEn]);

  useEffect(() => {
    if (thirdNameEn && dirtyFields.thirdNameEn && !dirtyFields.thirdNameAr) setValue("thirdNameAr", transliterateEnToAr(thirdNameEn));
  }, [thirdNameEn, setValue, dirtyFields.thirdNameAr, dirtyFields.thirdNameEn]);

  useEffect(() => {
    if (lastNameEn && dirtyFields.lastNameEn && !dirtyFields.lastNameAr) setValue("lastNameAr", transliterateEnToAr(lastNameEn));
  }, [lastNameEn, setValue, dirtyFields.lastNameAr, dirtyFields.lastNameEn]);


  // Step 1: Validate Phone and Send OTP
  const handleSendOTP = (e: React.FormEvent) => {
    e.preventDefault();
    const phoneRegex = /^05(6|9)\d{7}$/;
    if (!phoneRegex.test(phone)) {
      toast.error("Please enter a valid Jawwal (059) or Ooredoo (056) number");
      return;
    }
    
    // Generate random 4-digit OTP
    const code = Math.floor(1000 + Math.random() * 9000).toString();
    setGeneratedOtp(code);

    // Mock sending OTP
    toast.success(`OTP sent to ${phone}. Code: ${code}`, { duration: 6000, icon: '📩' });
    setStep(2);
  };

  // Step 2: Verify OTP
  const handleVerifyOTP = (e: React.FormEvent) => {
    e.preventDefault();
    if (otp.length !== 4) {
      toast.error("Please enter a valid 4-digit code");
      return;
    }
    
    if (otp === generatedOtp) {
      toast.success("Phone verified successfully");
      setValue("phone", phone); // Pre-fill wallet phone
      setValue("mobileNumber", phone); // Pre-fill contact mobile as well (can be changed)
      setStep(3);
    } else {
      toast.error(`Invalid code (Try ${generatedOtp})`);
    }
  };

  // Handle File Uploads with Preview
  const handleIdAttachmentChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      setIdAttachment(file);
      setAttachmentPhone(phone);
      const reader = new FileReader();
      reader.onloadend = () => {
        setIdAttachmentPreview(reader.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  const handlePersonalPhotoChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      setPersonalPhoto(file);
      setAttachmentPhone(phone);
      const reader = new FileReader();
      reader.onloadend = () => {
        setPersonalPhotoPreview(reader.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  // Step 3: Validate and Move to Review
  const handleReview = async () => {
    const isValid = await trigger();
    if (isValid) {
      setStep(4);
    } else {
      toast.error("Please fill all required fields correctly");
    }
  };

  // Step 4: Submit Final Registration
  const onSubmit = async (data: FormData) => {
    if ((!idAttachment && !idAttachmentPreview) || (!personalPhoto && !personalPhotoPreview)) {
      toast.error("Please upload both ID Attachment and Personal Photo");
      return;
    }

    try {
      const payload = {
        ...data,
        userId: data.idNumber,
        fullName: `${data.firstNameEn} ${data.lastNameEn}`,
        // In a real app, we would upload files to a storage service and send URLs
        // For now, we'll just simulate it
        idAttachmentName: idAttachment?.name || "Restored ID Attachment",
        personalPhotoName: personalPhoto?.name || "Restored Personal Photo"
      };
      
      await axios.post("/api/wallets/register", payload);
      toast.success("Wallet registered successfully!");
      localStorage.removeItem("walletRegistrationState");
      router.push("/");
    } catch (error) {
      toast.error("Failed to register wallet");
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 p-4">
      <div className="max-w-5xl mx-auto bg-white rounded-lg shadow p-6">
        <div className="flex items-center mb-6">
          <Link href="/" className="text-gray-600 hover:text-primary ml-4">
            <FaArrowRight size={20} />
          </Link>
          <h1 className="text-2xl font-bold text-primary">تسجيل محفظة عميل جديد</h1>
        </div>

        {/* Step 1: Phone Number Input */}
        {step === 1 && (
          <div className="max-w-md mx-auto">
            <div className="text-center mb-6">
              <div className="bg-blue-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4 text-blue-600">
                <FaMobileAlt size={32} />
              </div>
              <h2 className="text-xl font-bold text-gray-800">أدخل رقم الهاتف</h2>
              <p className="text-gray-500">سيتم إرسال رمز تحقق إلى هذا الرقم</p>
            </div>
            <form onSubmit={handleSendOTP} className="space-y-4">
              <div>
                <label className="block text-gray-700 mb-2">رقم الهاتف (Jawwal/Ooredoo)</label>
                <input
                  type="text"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder="059xxxxxxx or 056xxxxxxx"
                  className="w-full p-3 border rounded-lg text-left text-lg tracking-wider"
                  dir="ltr"
                  autoFocus
                />
              </div>
              <button type="submit" className="w-full bg-primary text-white py-3 rounded-lg hover:bg-teal-600 transition font-bold">
                إرسال رمز التحقق
              </button>
            </form>
          </div>
        )}

        {/* Step 2: OTP Verification */}
        {step === 2 && (
          <div className="max-w-md mx-auto">
            <div className="text-center mb-6">
              <div className="bg-green-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4 text-green-600">
                <FaLock size={32} />
              </div>
              <h2 className="text-xl font-bold text-gray-800">التحقق من الرقم</h2>
              <p className="text-gray-500">أدخل الرمز المرسل إلى {phone}</p>
            </div>
            <form onSubmit={handleVerifyOTP} className="space-y-4">
              <div>
                <label className="block text-gray-700 mb-2">رمز التحقق (OTP)</label>
                <input
                  type="text"
                  value={otp}
                  onChange={(e) => setOtp(e.target.value)}
                  placeholder="1234"
                  maxLength={4}
                  className="w-full p-3 border rounded-lg text-center text-2xl tracking-[1em]"
                  dir="ltr"
                  autoFocus
                />
                <p className="text-xs text-gray-400 mt-2 text-center">Code sent: {generatedOtp}</p>
              </div>
              <button type="submit" className="w-full bg-primary text-white py-3 rounded-lg hover:bg-teal-600 transition font-bold">
                تأكيد
              </button>
              <button 
                type="button" 
                onClick={() => setStep(1)}
                className="w-full text-gray-500 text-sm hover:text-gray-700"
              >
                تغيير رقم الهاتف
              </button>
            </form>
          </div>
        )}

        {/* Step 3: Registration Form */}
        {step === 3 && (
          <form onSubmit={handleSubmit(onSubmit)} className="space-y-6 animate-fade-in">
            <div className="bg-green-50 border border-green-200 text-green-700 p-3 rounded mb-4 text-sm flex items-center justify-between">
              <span>تم التحقق من الرقم: {phone}</span>
              <FaLock />
            </div>
            
            {/* Document Info */}
            <div className="bg-gray-50 p-4 rounded-lg border">
              <h3 className="font-bold text-gray-800 mb-4 border-b pb-2">بيانات الوثيقة</h3>
              <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                <div>
                  <label className="block text-gray-700 mb-1 text-sm">نوع الوثيقة <span className="text-red-500">*</span></label>
                  <select {...register("documentType")} className="w-full p-2 border rounded">
                    <option value="ID">هوية</option>
                    <option value="Passport">جواز سفر</option>
                  </select>
                </div>
                <div>
                  <label className="block text-gray-700 mb-1 text-sm">رقم الوثيقة <span className="text-red-500">*</span></label>
                  <input {...register("idNumber")} className="w-full p-2 border rounded" />
                  {errors.idNumber && <p className="text-red-500 text-xs">{errors.idNumber.message}</p>}
                </div>
                <div>
                  <label className="block text-gray-700 mb-1 text-sm">تاريخ الإصدار</label>
                  <Controller
                    control={control}
                    name="dateOfIssue"
                    render={({ field }) => (
                      <div className="relative">
                        <DatePicker
                          selected={field.value ? new Date(field.value) : null}
                          onChange={(date: Date | null) => field.onChange(date ? date.toISOString().split('T')[0] : "")}
                          dateFormat="yyyy-MM-dd"
                          className="w-full pl-4 pr-10 py-2.5 border rounded-lg outline-none focus:ring-2 focus:ring-blue-500 transition-all"
                          placeholderText="Select Date"
                          showYearDropdown
                          scrollableYearDropdown
                          yearDropdownItemNumber={50}
                          wrapperClassName="w-full"
                        />
                        <div className="absolute inset-y-0 right-0 flex items-center pr-3 pointer-events-none">
                          <FaCalendarAlt className="text-gray-400" />
                        </div>
                      </div>
                    )}
                  />
                  {errors.dateOfIssue && <p className="text-red-500 text-xs">{errors.dateOfIssue.message}</p>}
                </div>
                <div>
                  <label className="block text-gray-700 mb-1 text-sm">مكان الإصدار</label>
                  <input {...register("placeOfIssue")} list="placesOfIssue" className="w-full p-2 border rounded" />
                  <datalist id="placesOfIssue">
                    {suggestions.placesOfIssue.map((item) => <option key={item} value={item} />)}
                  </datalist>
                  {errors.placeOfIssue && <p className="text-red-500 text-xs">{errors.placeOfIssue.message}</p>}
                </div>
              </div>
            </div>

            {/* Personal Info - Arabic */}
            <div className="bg-gray-50 p-4 rounded-lg border">
              <h3 className="font-bold text-gray-800 mb-4 border-b pb-2">الاسم (بالعربية)</h3>
              <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
                <div>
                  <label className="block text-gray-700 mb-1 text-sm">الاسم الأول <span className="text-red-500">*</span></label>
                  <input {...register("firstNameAr")} list="firstNamesAr" className="w-full p-2 border rounded" />
                  <datalist id="firstNamesAr">
                    {suggestions.firstNamesAr.map((item) => <option key={item} value={item} />)}
                  </datalist>
                  {errors.firstNameAr && <p className="text-red-500 text-xs">{errors.firstNameAr.message}</p>}
                </div>
                <div>
                  <label className="block text-gray-700 mb-1 text-sm">اسم الأب <span className="text-red-500">*</span></label>
                  <input {...register("secondNameAr")} list="secondNamesAr" className="w-full p-2 border rounded" />
                  <datalist id="secondNamesAr">
                    {suggestions.secondNamesAr.map((item) => <option key={item} value={item} />)}
                  </datalist>
                  {errors.secondNameAr && <p className="text-red-500 text-xs">{errors.secondNameAr.message}</p>}
                </div>
                <div>
                  <label className="block text-gray-700 mb-1 text-sm">اسم الجد <span className="text-red-500">*</span></label>
                  <input {...register("thirdNameAr")} list="thirdNamesAr" className="w-full p-2 border rounded" />
                  <datalist id="thirdNamesAr">
                    {suggestions.thirdNamesAr.map((item) => <option key={item} value={item} />)}
                  </datalist>
                  {errors.thirdNameAr && <p className="text-red-500 text-xs">{errors.thirdNameAr.message}</p>}
                </div>
                <div>
                  <label className="block text-gray-700 mb-1 text-sm">اسم العائلة <span className="text-red-500">*</span></label>
                  <input {...register("lastNameAr")} list="lastNamesAr" className="w-full p-2 border rounded" />
                  <datalist id="lastNamesAr">
                    {suggestions.lastNamesAr.map((item) => <option key={item} value={item} />)}
                  </datalist>
                  {errors.lastNameAr && <p className="text-red-500 text-xs">{errors.lastNameAr.message}</p>}
                </div>
                <div>
                  <label className="block text-gray-700 mb-1 text-sm">اسم الأم <span className="text-red-500">*</span></label>
                  <input {...register("motherNameAr")} list="motherNamesAr" className="w-full p-2 border rounded" />
                  <datalist id="motherNamesAr">
                    {suggestions.motherNamesAr.map((item) => <option key={item} value={item} />)}
                  </datalist>
                  {errors.motherNameAr && <p className="text-red-500 text-xs">{errors.motherNameAr.message}</p>}
                </div>
              </div>
            </div>

            {/* Personal Info - English */}
            <div className="bg-gray-50 p-4 rounded-lg border">
              <h3 className="font-bold text-gray-800 mb-4 border-b pb-2">Name (English)</h3>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4" dir="ltr">
                <div>
                  <label className="block text-gray-700 mb-1 text-sm">First Name <span className="text-red-500">*</span></label>
                  <input {...register("firstNameEn")} list="firstNamesEn" className="w-full p-2 border rounded" />
                  <datalist id="firstNamesEn">
                    {suggestions.firstNamesEn.map((item) => <option key={item} value={item} />)}
                  </datalist>
                  {errors.firstNameEn && <p className="text-red-500 text-xs">{errors.firstNameEn.message}</p>}
                </div>
                <div>
                  <label className="block text-gray-700 mb-1 text-sm">Second Name <span className="text-red-500">*</span></label>
                  <input {...register("secondNameEn")} list="secondNamesEn" className="w-full p-2 border rounded" />
                  <datalist id="secondNamesEn">
                    {suggestions.secondNamesEn.map((item) => <option key={item} value={item} />)}
                  </datalist>
                  {errors.secondNameEn && <p className="text-red-500 text-xs">{errors.secondNameEn.message}</p>}
                </div>
                <div>
                  <label className="block text-gray-700 mb-1 text-sm">Third Name <span className="text-red-500">*</span></label>
                  <input {...register("thirdNameEn")} list="thirdNamesEn" className="w-full p-2 border rounded" />
                  <datalist id="thirdNamesEn">
                    {suggestions.thirdNamesEn.map((item) => <option key={item} value={item} />)}
                  </datalist>
                  {errors.thirdNameEn && <p className="text-red-500 text-xs">{errors.thirdNameEn.message}</p>}
                </div>
                <div>
                  <label className="block text-gray-700 mb-1 text-sm">Last Name <span className="text-red-500">*</span></label>
                  <input {...register("lastNameEn")} list="lastNamesEn" className="w-full p-2 border rounded" />
                  <datalist id="lastNamesEn">
                    {suggestions.lastNamesEn.map((item) => <option key={item} value={item} />)}
                  </datalist>
                  {errors.lastNameEn && <p className="text-red-500 text-xs">{errors.lastNameEn.message}</p>}
                </div>
              </div>
            </div>

            {/* Personal Details */}
            <div className="bg-gray-50 p-4 rounded-lg border">
              <h3 className="font-bold text-gray-800 mb-4 border-b pb-2">بيانات شخصية</h3>
              <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                <div>
                  <label className="block text-gray-700 mb-1 text-sm">تاريخ الميلاد <span className="text-red-500">*</span></label>
                  <Controller
                    control={control}
                    name="dateOfBirth"
                    render={({ field }) => (
                      <div className="relative">
                        <DatePicker
                          selected={field.value ? new Date(field.value) : null}
                          onChange={(date: Date | null) => field.onChange(date ? date.toISOString().split('T')[0] : "")}
                          dateFormat="yyyy-MM-dd"
                          className="w-full pl-4 pr-10 py-2.5 border rounded-lg outline-none focus:ring-2 focus:ring-blue-500 transition-all"
                          placeholderText="Select Date"
                          showYearDropdown
                          scrollableYearDropdown
                          yearDropdownItemNumber={100}
                          maxDate={new Date()}
                          wrapperClassName="w-full"
                        />
                        <div className="absolute inset-y-0 right-0 flex items-center pr-3 pointer-events-none">
                          <FaCalendarAlt className="text-gray-400" />
                        </div>
                      </div>
                    )}
                  />
                  {errors.dateOfBirth && <p className="text-red-500 text-xs">{errors.dateOfBirth.message}</p>}
                </div>
                <div>
                  <label className="block text-gray-700 mb-1 text-sm">الجنس <span className="text-red-500">*</span></label>
                  <div className="flex gap-4 mt-1">
                    <label className={`flex-1 flex items-center justify-center gap-2 p-2 border rounded-lg cursor-pointer transition-all ${watch("gender") === "Male" ? "bg-blue-50 border-blue-500 text-blue-700 ring-1 ring-blue-500" : "bg-white border-gray-300 hover:bg-gray-50"}`}>
                      <input type="radio" {...register("gender")} value="Male" className="hidden" />
                      <span className="font-medium">ذكر</span>
                    </label>
                    <label className={`flex-1 flex items-center justify-center gap-2 p-2 border rounded-lg cursor-pointer transition-all ${watch("gender") === "Female" ? "bg-pink-50 border-pink-500 text-pink-700 ring-1 ring-pink-500" : "bg-white border-gray-300 hover:bg-gray-50"}`}>
                      <input type="radio" {...register("gender")} value="Female" className="hidden" />
                      <span className="font-medium">أنثى</span>
                    </label>
                  </div>
                </div>
                <div>
                  <label className="block text-gray-700 mb-1 text-sm">الجنسية <span className="text-red-500">*</span></label>
                  <select {...register("nationality")} className="w-full p-2 border rounded">
                    <option value="">اختر الجنسية</option>
                    {nationalities.map((nat) => (
                      <option key={nat} value={nat}>{nat}</option>
                    ))}
                  </select>
                  {errors.nationality && <p className="text-red-500 text-xs">{errors.nationality.message}</p>}
                </div>
                <div>
                  <label className="block text-gray-700 mb-1 text-sm">المسمى الوظيفي <span className="text-red-500">*</span></label>
                  <select {...register("jobPosition")} className="w-full p-2 border rounded">
                    <option value="">اختر المسمى الوظيفي</option>
                    {jobTitles.map((job) => (
                      <option key={job} value={job}>{job}</option>
                    ))}
                  </select>
                  {errors.jobPosition && <p className="text-red-500 text-xs">{errors.jobPosition.message}</p>}
                </div>
                <div>
                  <label className="block text-gray-700 mb-1 text-sm">اللغة المفضلة <span className="text-red-500">*</span></label>
                  <select {...register("preferredLanguage")} className="w-full p-2 border rounded">
                    <option value="Arabic">العربية</option>
                    <option value="English">English</option>
                  </select>
                </div>
                <div>
                  <label className="block text-gray-700 mb-1 text-sm">مكان الميلاد (بالإنجليزي) <span className="text-red-500">*</span></label>
                  <input {...register("placeOfBirthEn")} list="placesOfBirth" className="w-full p-2 border rounded" dir="ltr" />
                  <datalist id="placesOfBirth">
                    {suggestions.placesOfBirth.map((item) => <option key={item} value={item} />)}
                  </datalist>
                  {errors.placeOfBirthEn && <p className="text-red-500 text-xs">{errors.placeOfBirthEn.message}</p>}
                </div>
              </div>
            </div>

            {/* Address & Location */}
            <div className="bg-gray-50 p-4 rounded-lg border">
              <h3 className="font-bold text-gray-800 mb-4 border-b pb-2">العنوان والموقع</h3>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div>
                  <label className="block text-gray-700 mb-1 text-sm">المدينة <span className="text-red-500">*</span></label>
                  <input {...register("city")} list="cities" className="w-full p-2 border rounded" />
                  <datalist id="cities">
                    {suggestions.cities.map((item) => <option key={item} value={item} />)}
                  </datalist>
                  {errors.city && <p className="text-red-500 text-xs">{errors.city.message}</p>}
                </div>
                <div>
                  <label className="block text-gray-700 mb-1 text-sm">المنطقة <span className="text-red-500">*</span></label>
                  <input {...register("region")} list="regions" className="w-full p-2 border rounded" />
                  <datalist id="regions">
                    {suggestions.regions.map((item) => <option key={item} value={item} />)}
                  </datalist>
                  {errors.region && <p className="text-red-500 text-xs">{errors.region.message}</p>}
                </div>
                <div>
                  <label className="block text-gray-700 mb-1 text-sm">بلد الإقامة</label>
                  <input {...register("residence")} list="residences" className="w-full p-2 border rounded" />
                  <datalist id="residences">
                    {suggestions.residences.map((item) => <option key={item} value={item} />)}
                  </datalist>
                  {errors.residence && <p className="text-red-500 text-xs">{errors.residence.message}</p>}
                </div>
                <div className="md:col-span-3">
                  <label className="block text-gray-700 mb-1 text-sm">العنوان الحالي</label>
                  <input {...register("address")} className="w-full p-2 border rounded" placeholder="اسم الشارع، رقم المبنى، إلخ" />
                  {errors.address && <p className="text-red-500 text-xs">{errors.address.message}</p>}
                </div>
                <div className="md:col-span-3">
                  <label className="block text-gray-700 mb-1 text-sm">العنوان الدائم <span className="text-red-500">*</span></label>
                  <input {...register("permanentAddress")} list="permanentAddresses" className="w-full p-2 border rounded" placeholder="العنوان كما هو في الهوية" />
                  <datalist id="permanentAddresses">
                    {suggestions.permanentAddresses.map((item) => <option key={item} value={item} />)}
                  </datalist>
                  {errors.permanentAddress && <p className="text-red-500 text-xs">{errors.permanentAddress.message}</p>}
                </div>
              </div>
            </div>

            {/* Wallet & Contact Details */}
            <div className="bg-gray-50 p-4 rounded-lg border">
              <h3 className="font-bold text-gray-800 mb-4 border-b pb-2">بيانات الاتصال والمحفظة</h3>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div>
                  <label className="block text-gray-700 mb-1 text-sm">رقم المحفظة (موبايل)</label>
                  <input 
                    {...register("phone")} 
                    className="w-full p-2 border rounded bg-gray-200 text-gray-600 cursor-not-allowed" 
                    readOnly 
                  />
                </div>
                <div>
                  <label className="block text-gray-700 mb-1 text-sm">رقم الموبايل (للتواصل)</label>
                  <input {...register("mobileNumber")} className="w-full p-2 border rounded" />
                  {errors.mobileNumber && <p className="text-red-500 text-xs">{errors.mobileNumber.message}</p>}
                </div>
                <div>
                  <label className="block text-gray-700 mb-1 text-sm">البريد الإلكتروني</label>
                  <input {...register("email")} className="w-full p-2 border rounded" />
                  {errors.email && <p className="text-red-500 text-xs">{errors.email.message}</p>}
                </div>
                <div>
                  <label className="block text-gray-700 mb-1 text-sm">نوع المحفظة</label>
                  <select {...register("type")} className="w-full p-2 border rounded">
                    <option value="Personal">شخصي</option>
                    <option value="Business">تجاري</option>
                    <option value="Permanent">دائمة (Permanent)</option>
                  </select>
                </div>
                <div>
                  <label className="block text-gray-700 mb-1 text-sm">الرصيد الأولي</label>
                  <input type="number" {...register("balance", { valueAsNumber: true })} className="w-full p-2 border rounded" />
                  {errors.balance && <p className="text-red-500 text-xs">{errors.balance.message}</p>}
                </div>
              </div>
            </div>

            <button type="button" onClick={handleReview} className="w-full bg-primary text-white py-3 rounded hover:bg-teal-600 transition font-bold text-lg">
              مراجعة البيانات
            </button>
          </form>
        )}

        {/* Step 4: Review & Upload */}
        {step === 4 && (
          <div className="space-y-6 animate-fade-in">
            <div className="bg-blue-50 border border-blue-200 text-blue-700 p-4 rounded-lg mb-4">
              <h3 className="font-bold text-lg mb-2">مراجعة البيانات</h3>
              <p className="text-sm">يرجى التأكد من صحة البيانات قبل إرفاق المستندات.</p>
            </div>

            <div className="bg-gray-50 p-6 rounded-lg border space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
                <div><span className="font-bold">الاسم الكامل (عربي):</span> {getValues("firstNameAr")} {getValues("lastNameAr")}</div>
                <div><span className="font-bold">Full Name (English):</span> {getValues("firstNameEn")} {getValues("lastNameEn")}</div>
                <div><span className="font-bold">رقم الهوية:</span> {getValues("idNumber")}</div>
                <div><span className="font-bold">تاريخ الميلاد:</span> {getValues("dateOfBirth")}</div>
                <div><span className="font-bold">رقم الموبايل:</span> {getValues("mobileNumber")}</div>
                <div><span className="font-bold">العنوان:</span> {getValues("city")} - {getValues("region")}</div>
              </div>
            </div>

            <div className="bg-white p-6 rounded-lg border shadow-sm">
              <h3 className="font-bold text-gray-800 mb-4 border-b pb-2">المرفقات المطلوبة</h3>
              
              <div className="space-y-4">
                <div>
                  <label className="block text-gray-700 mb-2 font-medium">صورة الهوية (ID Attachment) <span className="text-red-500">*</span></label>
                  <div className={`border-2 border-dashed border-gray-300 rounded-lg text-center hover:bg-gray-50 transition cursor-pointer relative overflow-hidden group ${idAttachmentPreview ? 'p-2' : 'p-6'}`}>
                    <input 
                      type="file" 
                      accept="image/*,.pdf"
                      onChange={handleIdAttachmentChange}
                      className="absolute inset-0 w-full h-full opacity-0 cursor-pointer z-10"
                    />
                    <div className="flex flex-col items-center justify-center text-gray-500 w-full">
                      {idAttachmentPreview ? (
                        <div className="relative w-full h-80 bg-gray-100 rounded-lg overflow-hidden shadow-inner">
                          <img src={idAttachmentPreview} alt="ID Preview" className="w-full h-full object-contain" />
                          <div className="absolute inset-0 bg-black bg-opacity-40 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity text-white font-bold text-lg backdrop-blur-sm">
                            <span className="bg-black/50 px-4 py-2 rounded-full border border-white/30">تغيير الصورة</span>
                          </div>
                        </div>
                      ) : (
                        <>
                          <span className="text-3xl mb-2">📄</span>
                          <span>اضغط لرفع صورة الهوية</span>
                        </>
                      )}
                    </div>
                  </div>
                </div>

                <div>
                  <label className="block text-gray-700 mb-2 font-medium">صورة شخصية مع الهوية (Selfie with ID) <span className="text-red-500">*</span></label>
                  <div className={`border-2 border-dashed border-gray-300 rounded-lg text-center hover:bg-gray-50 transition cursor-pointer relative overflow-hidden group ${personalPhotoPreview ? 'p-2' : 'p-6'}`}>
                    <input 
                      type="file" 
                      accept="image/*"
                      onChange={handlePersonalPhotoChange}
                      className="absolute inset-0 w-full h-full opacity-0 cursor-pointer z-10"
                    />
                    <div className="flex flex-col items-center justify-center text-gray-500 w-full">
                      {personalPhotoPreview ? (
                        <div className="relative w-full h-80 bg-gray-100 rounded-lg overflow-hidden shadow-inner">
                          <img src={personalPhotoPreview} alt="Selfie Preview" className="w-full h-full object-contain" />
                          <div className="absolute inset-0 bg-black bg-opacity-40 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity text-white font-bold text-lg backdrop-blur-sm">
                            <span className="bg-black/50 px-4 py-2 rounded-full border border-white/30">تغيير الصورة</span>
                          </div>
                        </div>
                      ) : (
                        <>
                          <span className="text-3xl mb-2">🤳</span>
                          <span>اضغط لرفع صورة شخصية مع الهوية</span>
                        </>
                      )}
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <div className="flex gap-4">
              <button 
                onClick={() => setStep(3)}
                className="flex-1 bg-gray-200 text-gray-800 py-3 rounded hover:bg-gray-300 transition font-bold"
              >
                تعديل البيانات
              </button>
              <button 
                onClick={handleSubmit(onSubmit)}
                className="flex-[2] bg-primary text-white py-3 rounded hover:bg-teal-600 transition font-bold text-lg"
              >
                تأكيد وإرسال الطلب
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}