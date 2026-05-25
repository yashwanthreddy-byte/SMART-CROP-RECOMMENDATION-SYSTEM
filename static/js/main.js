// Language Dictionaries
const translations = {
    'EN': {
        'nav_login': 'Login',
        'nav_register': 'Register',
        'nav_dashboard': 'Dashboard',
        'nav_logout': 'Logout',
        'app_title': 'Smart Crop',

        // Home
        'home_title': 'Smart Crop Recommendation System',
        'home_desc': 'This platform helps farmers select the most suitable crops based on soil condition, water availability, location, and season. Discover the best crops to grow for better yield and productivity.',
        'home_feat1_title': 'Water Info',
        'home_feat1_desc': 'Analyzes based on local rainfall and irrigation availability.',
        'home_feat2_title': 'Soil Conditions',
        'home_feat2_desc': 'Factors in soil type, color, and essential nutrients (N-P-K).',
        'home_feat3_title': 'Weather & Season',
        'home_feat3_desc': 'Matches crops to Kharif, Rabi, and Summer seasons perfectly.',
        'home_feat4_title': 'Maximize Yield',
        'home_feat4_desc': 'Get the top 3 best crop choices completely tailored to your farm.',
        'home_cta': 'Ready to start growing the smart way?',

        // Registration
        'reg_title': 'Farmer Registration',
        'reg_sub': 'Create your account to get tailored crop recommendations.',
        'lbl_fullname': 'Full Name',
        'lbl_mobile': 'Mobile Number',
        'lbl_state': 'State',
        'lbl_district': 'District',
        'lbl_password': 'Password',
        'btn_register': 'Register Now',
        'txt_already': 'Already registered?',
        'link_login_here': 'Login here',
        'placeholder_name': 'e.g. Ramesh Kumar',
        'placeholder_mobile': '10-digit number',
        'placeholder_select_state': 'Select State',
        'placeholder_select_district': 'Select District',
        'placeholder_password': 'Create strong password',

        // Login
        'log_title': 'Welcome Back!',
        'log_sub': 'Login to access your dashboard.',
        'btn_login': 'Login securely',
        'txt_new': 'New Farmer?',
        'link_reg_here': 'Register here',
        'link_forgot_pwd': 'Forgot Password?',

        // Forgot Password Flow
        'forgot_title': 'Forgot Password',
        'forgot_sub': 'Enter your registered mobile number to receive an OTP.',
        'btn_send_otp': 'Send OTP',
        'link_back_login': 'Back to Login',

        'otp_title': 'Verify OTP',
        'otp_sub': 'Enter the 4 digit OTP sent to your mobile.',
        'lbl_otp': 'Enter OTP',
        'placeholder_otp': 'e.g. 1234',
        'btn_verify': 'Verify OTP',
        'link_resend': 'Resend OTP',

        'reset_title': 'Reset Password',
        'reset_sub': 'Create a new password for your account.',
        'lbl_new_password': 'New Password',
        'placeholder_new_password': 'Enter new password',
        'lbl_confirm_password': 'Confirm Password',
        'placeholder_confirm_password': 'Confirm new password',
        'btn_reset': 'Reset Password',

        // Dashboard
        'dash_welcome_sub': "Let's find the best crop for your farm.",
        'sec_location': 'Location & Weather',
        'lbl_rainfall': 'Rainfall Level (mm)',
        'lbl_season': 'Season',
        'sec_soil': 'Soil Details',
        'lbl_soil_type': 'Soil Type',
        'lbl_soil_color': 'Soil Color',
        'sec_water': 'Water & Soil Nutrients',
        'lbl_water_avail': 'Water Availability',
        'lbl_low': 'Low / Dry',
        'lbl_med': 'Medium',
        'lbl_high': 'Abundant',
        'lbl_n': 'Nitrogen (N)',
        'lbl_p': 'Phosphorus (P)',
        'lbl_k': 'Potassium (K)',
        'btn_get_rec': 'Get Crop Recommendation',

        // Results Page
        'res_title': 'Top Recommendations',
        'res_sub': 'Based on your farm\'s soil, weather, and water levels.',
        'res_choice1': '#1 Choice',
        'res_suitability': 'Suitability:',
        'res_water_req': 'Water Requirement',
        'res_soil_suit': 'Soil Suitability',
        'res_growth_dur': 'Growth Duration',
        'res_best_season': 'Best Season',
        'res_pro_tip': 'Pro Farming Tip',
        'btn_try_another': 'Try Another Recommendation',

        // Select Options
        'opt_kharif': 'Kharif (Monsoon)',
        'opt_rabi': 'Rabi (Winter)',
        'opt_summer': 'Zaid (Summer)',
        'opt_loamy': 'Loamy',
        'opt_clay': 'Clay',
        'opt_sandy': 'Sandy',
        'opt_black': 'Black',
        'opt_red': 'Red',
        'opt_brown': 'Brown',
        'opt_light': 'Light / Sandy',

        // Flash Messages
        'Registration successful. Please login.': 'Registration successful. Please login.',
        'Mobile number already registered.': 'Mobile number already registered.',
        'Invalid mobile number or password.': 'Invalid mobile number or password.',
        'An OTP has been sent to ': 'An OTP has been sent to ',
        'No account found with this mobile number.': 'No account found with this mobile number.',
        'Session expired. Please request a new OTP.': 'Session expired. Please request a new OTP.',
        'Invalid OTP. Please try again.': 'Invalid OTP. Please try again.',
        'Unauthorized access. Please verify OTP first.': 'Unauthorized access. Please verify OTP first.',
        'Passwords do not match.': 'Passwords do not match.',
        'Password reset successful! Please login with your new password.': 'Password reset successful! Please login with your new password.',
        'Failed to reset password. Please try again later.': 'Failed to reset password. Please try again later.',

        // Crops Data
        'Rice': 'Rice', 'Wheat': 'Wheat', 'Maize': 'Maize', 'Cotton': 'Cotton',
        'Sugarcane': 'Sugarcane', 'Groundnut': 'Groundnut', 'Mustard': 'Mustard', 'Soybean': 'Soybean',

        'High (1000-1500mm)': 'High (1000-1500mm)',
        'Medium (450-650mm)': 'Medium (450-650mm)',
        'Medium (500-800mm)': 'Medium (500-800mm)',
        'Medium (700-1200mm)': 'Medium (700-1200mm)',
        'Very High (1500-2500mm)': 'Very High (1500-2500mm)',
        'Low-Medium (500-700mm)': 'Low-Medium (500-700mm)',
        'Low (200-400mm)': 'Low (200-400mm)',
        'Medium (450-700mm)': 'Medium (450-700mm)',

        'Clay, Loamy': 'Clay, Loamy',
        'Loamy, Clay': 'Loamy, Clay',
        'Sandy, Loamy': 'Sandy, Loamy',
        'Black, Clay': 'Black, Clay',

        '120-150 days': '120-150 days',
        '100-120 days': '100-120 days',
        '90-110 days': '90-110 days',
        '150-180 days': '150-180 days',
        '10-18 months': '10-18 months',

        'Kharif': 'Kharif', 'Rabi': 'Rabi', 'Annual': 'Annual',

        'Maintain standing water (2-5 cm) during growth. Apply nitrogen in splits.': 'Maintain standing water (2-5 cm) during growth. Apply nitrogen in splits.',
        'Needs cool weather for early growth and warm for ripening.': 'Needs cool weather for early growth and warm for ripening.',
        'Avoid waterlogging at all stages. Ensure adequate phosphorus.': 'Avoid waterlogging at all stages. Ensure adequate phosphorus.',
        'Requires 210 frost-free days. Avoid excess irrigation.': 'Requires 210 frost-free days. Avoid excess irrigation.',
        'Heavy feeder. Needs frequent irrigation and weed control.': 'Heavy feeder. Needs frequent irrigation and weed control.',
        'Ensure well-drained soil for easy peg penetration.': 'Ensure well-drained soil for easy peg penetration.',
        'Highly sensitive to waterlogging. Needs limited irrigation.': 'Highly sensitive to waterlogging. Needs limited irrigation.',
        'Ensure good drainage. Responds well to phosphorus.': 'Ensure good drainage. Responds well to phosphorus.',

        // Footer
        'footer_credits': '© 2026 Smart Crop Recommendation. Designed for Indian Farmers 👨🏽‍🌾'
    },
    'HI': {
        'nav_login': 'लॉगिन',
        'nav_register': 'पंजीकरण',
        'nav_dashboard': 'डैशबोर्ड',
        'nav_logout': 'लॉगआउट',
        'app_title': 'स्मार्ट फसल',

        'home_title': 'स्मार्ट फसल सलाह प्रणाली',
        'home_desc': 'यह मंच किसानों को मिट्टी की स्थिति, पानी की उपलब्धता, स्थान और मौसम के आधार पर सबसे उपयुक्त फसल चुनने में मदद करता है। बेहतर उपज और उत्पादकता के लिए सबसे अच्छी फसलें खोजें।',
        'home_feat1_title': 'पानी की जानकारी',
        'home_feat1_desc': 'स्थानीय वर्षा और सिंचाई उपलब्धता के आधार पर विश्लेषण करता है।',
        'home_feat2_title': 'मिट्टी की स्थिति',
        'home_feat2_desc': 'मिट्टी के प्रकार, रंग और आवश्यक पोषक तत्वों (N-P-K) को शामिल करता है।',
        'home_feat3_title': 'मौसम और ऋतु',
        'home_feat3_desc': 'खरीफ, रबी और जायद के मौसम के लिए पूरी तरह से फसलों का मिलान करता है।',
        'home_feat4_title': 'अधिकतम उपज',
        'home_feat4_desc': 'आपके खेत के लिए पूरी तरह से अनुकूलित शीर्ष 3 सर्वोत्तम फसल विकल्प प्राप्त करें।',
        'home_cta': 'स्मार्ट तरीके से खेती शुरू करने के लिए तैयार हैं?',

        'reg_title': 'किसान पंजीकरण',
        'reg_sub': 'अपनी फसल की सलाह पाने के लिए खाता बनाएं।',
        'lbl_fullname': 'पूरा नाम',
        'lbl_mobile': 'मोबाइल नंबर',
        'lbl_state': 'राज्य',
        'lbl_district': 'ज़िला',
        'lbl_password': 'पासवर्ड',
        'btn_register': 'पंजीकरण करें',
        'txt_already': 'क्या आप पहले से पंजीकृत हैं?',
        'link_login_here': 'यहाँ लॉगिन करें',
        'placeholder_name': 'उदा. रमेश कुमार',
        'placeholder_mobile': '10-अंकीय नंबर',
        'placeholder_select_state': 'राज्य चुनें',
        'placeholder_select_district': 'ज़िला चुनें',
        'placeholder_password': 'मजबूत कुंजिका बनाएं',

        'log_title': 'वापसी पर स्वागत है!',
        'log_sub': 'अपने डैशबोर्ड तक पहुंचने के लिए लॉगिन करें।',
        'btn_login': 'सुरक्षित लॉगिन',
        'txt_new': 'नए किसान?',
        'link_reg_here': 'यहाँ पंजीकरण करें',
        'link_forgot_pwd': 'पासवर्ड भूल गए?',

        'forgot_title': 'पासवर्ड भूल गए',
        'forgot_sub': 'OTP प्राप्त करने के लिए अपना पंजीकृत मोबाइल नंबर दर्ज करें।',
        'btn_send_otp': 'OTP भेजें',
        'link_back_login': 'लॉगिन पर वापस',

        'otp_title': 'OTP सत्यापित करें',
        'otp_sub': 'आपके मोबाइल पर भेजा गया 4 अंकों का OTP दर्ज करें।',
        'lbl_otp': 'OTP दर्ज करें',
        'placeholder_otp': 'उदा. 1234',
        'btn_verify': 'OTP सत्यापित करें',
        'link_resend': 'OTP फिर से भेजें',

        'reset_title': 'पासवर्ड रीसेट करें',
        'reset_sub': 'अपने खाते के लिए एक नया पासवर्ड बनाएं।',
        'lbl_new_password': 'नया पासवर्ड',
        'placeholder_new_password': 'नया पासवर्ड दर्ज करें',
        'lbl_confirm_password': 'पासवर्ड की पुष्टि करें',
        'placeholder_confirm_password': 'नए पासवर्ड की पुष्टि करें',
        'btn_reset': 'पासवर्ड रीसेट करें',

        'dash_welcome_sub': "आइए आपके खेत के लिए सबसे अच्छी फसल का पता लगाएं।",
        'sec_location': 'स्थान और मौसम',
        'lbl_rainfall': 'वर्षा स्तर (मिमी)',
        'lbl_season': 'मौसम',
        'sec_soil': 'मिट्टी का विवरण',
        'lbl_soil_type': 'मिट्टी का प्रकार',
        'lbl_soil_color': 'मिट्टी का रंग',
        'sec_water': 'पानी और मिट्टी के पोषक तत्व',
        'lbl_water_avail': 'पानी की उपलब्धता',
        'lbl_low': 'कम / सूखा',
        'lbl_med': 'मध्यम',
        'lbl_high': 'प्रचुर मात्रा में',
        'lbl_n': 'नाइट्रोजन (N)',
        'lbl_p': 'फॉस्फोरस (P)',
        'lbl_k': 'पोटैशियम (K)',
        'btn_get_rec': 'फसल की सलाह प्राप्त करें',

        'res_title': 'शीर्ष सिफ़ारिशें',
        'res_sub': 'आपके खेत की मिट्टी, मौसम और पानी के स्तर के आधार पर।',
        'res_choice1': '#1 विकल्प',
        'res_suitability': 'उपयुक्तता:',
        'res_water_req': 'पानी की आवश्यकता',
        'res_soil_suit': 'मिट्टी की उपयुक्तता',
        'res_growth_dur': 'विकास अवधि',
        'res_best_season': 'सर्वोत्तम मौसम',
        'res_pro_tip': 'खेती की सलाह',
        'btn_try_another': 'अन्य सिफ़ारिश देखें',

        'opt_kharif': 'खरीफ (मानसून)',
        'opt_rabi': 'रबी (सर्दी)',
        'opt_summer': 'जायद (गर्मी)',
        'opt_loamy': 'दोमट',
        'opt_clay': 'चिकनी',
        'opt_sandy': 'बलुई',
        'opt_black': 'काली',
        'opt_red': 'लाल',
        'opt_brown': 'भूरी',
        'opt_light': 'हल्की / बलुई',

        'Registration successful. Please login.': 'पंजीकरण सफल रहा। कृपया लॉगिन करें।',
        'Mobile number already registered.': 'यह मोबाइल नंबर पहले से ही पंजीकृत है।',
        'Invalid mobile number or password.': 'अमान्य मोबाइल नंबर या पासवर्ड।',
        'An OTP has been sent to ': 'एक OTP भेजा गया है ',
        'No account found with this mobile number.': 'इस मोबाइल नंबर से कोई खाता नहीं मिला।',
        'Session expired. Please request a new OTP.': 'सत्र समाप्त हो गया है। कृपया एक नया OTP अनुरोध करें।',
        'Invalid OTP. Please try again.': 'अमान्य OTP। कृपया पुनः प्रयास करें।',
        'Unauthorized access. Please verify OTP first.': 'अनधिकृत पहुंच। कृपया पहले OTP सत्यापित करें।',
        'Passwords do not match.': 'पासवर्ड मेल नहीं खाते।',
        'Password reset successful! Please login with your new password.': 'पासवर्ड सफलतापूर्वक रीसेट हो गया! कृपया अपने नए पासवर्ड से लॉगिन करें।',
        'Failed to reset password. Please try again later.': 'पासवर्ड रीसेट करने में विफल। कृपया बाद में पुनः प्रयास करें।',

        'Rice': 'चावल (धान)', 'Wheat': 'गेहूँ', 'Maize': 'मक्का', 'Cotton': 'कपास',
        'Sugarcane': 'गन्ना', 'Groundnut': 'मूँगफली', 'Mustard': 'सरसों', 'Soybean': 'सोयाबीन',

        'High (1000-1500mm)': 'उच्च (1000-1500मिमी)',
        'Medium (450-650mm)': 'मध्यम (450-650मिमी)',
        'Medium (500-800mm)': 'मध्यम (500-800मिमी)',
        'Medium (700-1200mm)': 'मध्यम (700-1200मिमी)',
        'Very High (1500-2500mm)': 'बहुत अधिक (1500-2500मिमी)',
        'Low-Medium (500-700mm)': 'निम्न-मध्यम (500-700मिमी)',
        'Low (200-400mm)': 'निम्न (200-400मिमी)',
        'Medium (450-700mm)': 'मध्यम (450-700मिमी)',

        'Clay, Loamy': 'चिकनी, दोमट',
        'Loamy, Clay': 'दोमट, चिकनी',
        'Sandy, Loamy': 'बलुई, दोमट',
        'Black, Clay': 'काली, चिकनी',

        '120-150 days': '120-150 दिन',
        '100-120 days': '100-120 दिन',
        '90-110 days': '90-110 दिन',
        '150-180 days': '150-180 दिन',
        '10-18 months': '10-18 महीने',

        'Kharif': 'खरीफ', 'Rabi': 'रबी', 'Annual': 'वार्षिक',

        'Maintain standing water (2-5 cm) during growth. Apply nitrogen in splits.': 'विकास के दौरान स्थिर पानी (2-5 सेमी) बनाए रखें। नाइट्रोजन को हिस्सों में डालें।',
        'Needs cool weather for early growth and warm for ripening.': 'शुरुआती विकास के लिए ठंडे मौसम और पकने के लिए गर्म मौसम की आवश्यकता होती है।',
        'Avoid waterlogging at all stages. Ensure adequate phosphorus.': 'हर स्तर पर जलभराव से बचें। पर्याप्त फॉस्फोरस सुनिश्चित करें।',
        'Requires 210 frost-free days. Avoid excess irrigation.': '210 पाला मुक्त दिनों की आवश्यकता है। अत्यधिक सिंचाई से बचें।',
        'Heavy feeder. Needs frequent irrigation and weed control.': 'भारी खुराक चाहिए। बार-बार सिंचाई और खरपतवार नियंत्रण की आवश्यकता होती है।',
        'Ensure well-drained soil for easy peg penetration.': 'आसानी से जड़ें फैलने के लिए अच्छी तरह से सूखी मिट्टी सुनिश्चित करें।',
        'Highly sensitive to waterlogging. Needs limited irrigation.': 'जलभराव के प्रति अत्यधिक संवेदनशील। सीमित सिंचाई की आवश्यकता है।',
        'Ensure good drainage. Responds well to phosphorus.': 'अच्छी जल निकासी सुनिश्चित करें। फॉस्फोरस के प्रति अनुकूल।',

        'footer_credits': '© 2026 स्मार्ट फसल सलाह। भारतीय किसानों के लिए डिज़ाइन किया गया 👨🏽‍🌾'
    },
    'MR': {
        'nav_login': 'लॉगिन',
        'nav_register': 'नोंदणी',
        'nav_dashboard': 'डॅशबोर्ड',
        'nav_logout': 'लॉगआउट',
        'app_title': 'स्मार्ट पीक',

        'home_title': 'स्मार्ट पीक शिफारस प्रणाली',
        'home_desc': 'हे व्यासपीठ शेतकऱ्यांना मातीची स्थिती, पाण्याची उपलब्धता, स्थान आणि हंगामावर आधारित सर्वात योग्य पिके निवडण्यास मदत करते. चांगल्या उत्पन्नासाठी उत्तम पिके शोधा.',
        'home_feat1_title': 'पाण्याची माहिती',
        'home_feat1_desc': 'स्थानिक पर्जन्यमान आणि सिंचन उपलब्धतेवर आधारित विश्लेषण करते.',
        'home_feat2_title': 'मातीची स्थिती',
        'home_feat2_desc': 'मातीचा प्रकार, रंग आणि आवश्यक पोषक तत्त्वे (N-P-K) विचारात घेते.',
        'home_feat3_title': 'हवामान आणि हंगाम',
        'home_feat3_desc': 'खरीप, रबी आणि उन्हाळी हंगामासाठी पिकांची उत्तम निवड करते.',
        'home_feat4_title': 'जास्तीत जास्त उत्पन्न',
        'home_feat4_desc': 'तुमच्या शेतासाठी पूर्णपणे अनुकूल असे ३ सर्वोत्तम पीक पर्याय मिळवा.',
        'home_cta': 'स्मार्ट पद्धतीने शेती सुरू करण्यासाठी तयार आहात का?',

        'reg_title': 'शेतकरी नोंदणी',
        'reg_sub': 'पीक शिफारसी मिळवण्यासाठी तुमचे खाते तयार करा.',
        'lbl_fullname': 'पूर्ण नाव',
        'lbl_mobile': 'मोबाईल नंबर',
        'lbl_state': 'राज्य',
        'lbl_district': 'जिल्हा',
        'lbl_password': 'पासवर्ड',
        'btn_register': 'नोंदणी करा',
        'txt_already': 'आधीच नोंदणीकृत आहात?',
        'link_login_here': 'येथे लॉगिन करा',
        'placeholder_name': 'उदा. रमेश कुमार',
        'placeholder_mobile': '१०-अंकी नंबर',
        'placeholder_select_state': 'राज्य निवडा',
        'placeholder_select_district': 'जिल्हा निवडा',
        'placeholder_password': 'मजबूत पासवर्ड तयार करा',

        'log_title': 'पुन्हा स्वागत आहे!',
        'log_sub': 'तुमच्या डॅशबोर्डवर प्रवेश करण्यासाठी लॉगिन करा.',
        'btn_login': 'सुरक्षितपणे लॉगिन करा',
        'txt_new': 'नवीन शेतकरी?',
        'link_reg_here': 'येथे नोंदणी करा',
        'link_forgot_pwd': 'पासवर्ड विसरलात?',

        'forgot_title': 'पासवर्ड विसरलात',
        'forgot_sub': 'OTP मिळवण्यासाठी तुमचा नोंदणीकृत मोबाईल नंबर प्रविष्ट करा.',
        'btn_send_otp': 'OTP पाठवा',
        'link_back_login': 'लॉगिनवर परत',

        'otp_title': 'OTP सत्यापित करा',
        'otp_sub': 'तुमच्या मोबाईलवर पाठवलेला ४ अंकी OTP प्रविष्ट करा.',
        'lbl_otp': 'OTP प्रविष्ट करा',
        'placeholder_otp': 'उदा. १२३४',
        'btn_verify': 'OTP सत्यापित करा',
        'link_resend': 'OTP पुन्हा पाठवा',

        'reset_title': 'पासवर्ड रीसेट करा',
        'reset_sub': 'तुमच्या खात्यासाठी नवीन पासवर्ड तयार करा.',
        'lbl_new_password': 'नवीन पासवर्ड',
        'placeholder_new_password': 'नवीन पासवर्ड प्रविष्ट करा',
        'lbl_confirm_password': 'पासवर्डची पुष्टी करा',
        'placeholder_confirm_password': 'नवीन पासवर्डची पुष्टी करा',
        'btn_reset': 'पासवर्ड रीसेट करा',

        'dash_welcome_sub': "चला तुमच्या शेतासाठी सर्वोत्तम पीक शोधूया.",
        'sec_location': 'स्थान आणि हवामान',
        'lbl_rainfall': 'पावसाची पातळी (मिमी)',
        'lbl_season': 'हंगाम',
        'sec_soil': 'मातीचे तपशील',
        'lbl_soil_type': 'मातीचा प्रकार',
        'lbl_soil_color': 'मातीचा रंग',
        'sec_water': 'पाणी आणि मातीतील पोषक तत्त्वे',
        'lbl_water_avail': 'पाण्याची उपलब्धता',
        'lbl_low': 'कमी / कोरडे',
        'lbl_med': 'मध्यम',
        'lbl_high': 'विपुल',
        'lbl_n': 'नत्र (N)',
        'lbl_p': 'स्फुरद (P)',
        'lbl_k': 'पालाश (K)',
        'btn_get_rec': 'पीक शिफारस मिळवा',

        'res_title': 'सर्वोच्च शिफारसी',
        'res_sub': 'तुमच्या शेतातील माती, हवामान आणि पाण्याच्या पातळीवर आधारित.',
        'res_choice1': '#१ निवड',
        'res_suitability': 'उपयुक्तता:',
        'res_water_req': 'पाण्याची आवश्यकता',
        'res_soil_suit': 'मातीची उपयुक्तता',
        'res_growth_dur': 'वाढीचा कालावधी',
        'res_best_season': 'उत्तम हंगाम',
        'res_pro_tip': 'शेतीचा सल्ला',
        'btn_try_another': 'दुसरी शिफारस पहा',

        'opt_kharif': 'खरीप (मान्सून)',
        'opt_rabi': 'रब्बी (हिवाळा)',
        'opt_summer': 'उन्हाळी',
        'opt_loamy': 'पोयट्याची',
        'opt_clay': 'चिकणमाती',
        'opt_sandy': 'वाळूयुक्त',
        'opt_black': 'काळी',
        'opt_red': 'लाल',
        'opt_brown': 'तपकिरी',
        'opt_light': 'फिकट / वाळूयुक्त',

        'Registration successful. Please login.': 'नोंदणी यशस्वी. कृपया लॉगिन करा.',
        'Mobile number already registered.': 'मोबाईल नंबर आधीच नोंदणीकृत आहे.',
        'Invalid mobile number or password.': 'अवैध मोबाईल क्रमांक किंवा पासवर्ड.',
        'An OTP has been sent to ': 'एक OTP पाठवला आहे ',
        'No account found with this mobile number.': 'या मोबाईल नंबरवर कोणतेही खाते आढळले नाही.',
        'Session expired. Please request a new OTP.': 'सत्र कालबाह्य झाले आहे. कृपया नवीन OTP ची विनंती करा.',
        'Invalid OTP. Please try again.': 'अवैध OTP. कृपया पुन्हा प्रयत्न करा.',
        'Unauthorized access. Please verify OTP first.': 'अनधिकृत प्रवेश. कृपया आधी OTP सत्यापित करा.',
        'Passwords do not match.': 'पासवर्ड जुळत नाहीत.',
        'Password reset successful! Please login with your new password.': 'पासवर्ड यशस्वीरित्या रीसेट झाला! कृपया तुमच्या नवीन पासवर्डने लॉगिन करा.',
        'Failed to reset password. Please try again later.': 'पासवर्ड रीसेट करण्यात अयशस्वी. कृपया नंतर पुन्हा प्रयत्न करा.',

        'Rice': 'तांदूळ (भात)', 'Wheat': 'गहू', 'Maize': 'मका', 'Cotton': 'कापूस',
        'Sugarcane': 'ऊस', 'Groundnut': 'भुईमूग', 'Mustard': 'मोहरी', 'Soybean': 'सोयाबीन',

        'High (1000-1500mm)': 'जास्त (१०००-१५००मिमी)',
        'Medium (450-650mm)': 'मध्यम (४५०-६५०मिमी)',
        'Medium (500-800mm)': 'मध्यम (५००-८००मिमी)',
        'Medium (700-1200mm)': 'मध्यम (७००-१२००मिमी)',
        'Very High (1500-2500mm)': 'खूप जास्त (१५००-२५००मिमी)',
        'Low-Medium (500-700mm)': 'कमी-मध्यम (५००-७००मिमी)',
        'Low (200-400mm)': 'कमी (२००-४००मिमी)',
        'Medium (450-700mm)': 'मध्यम (४५०-७००मिमी)',

        'Clay, Loamy': 'चिकणमाती, पोयट्याची',
        'Loamy, Clay': 'पोयट्याची, चिकणमाती',
        'Sandy, Loamy': 'वाळूयुक्त, पोयट्याची',
        'Black, Clay': 'काळी, चिकणमाती',

        '120-150 days': '१२०-१५० दिवस',
        '100-120 days': '१००-१२० दिवस',
        '90-110 days': '९०-११० दिवस',
        '150-180 days': '१५०-१८० दिवस',
        '10-18 months': '१०-१८ महिने',

        'Kharif': 'खरीप', 'Rabi': 'रब्बी', 'Annual': 'वार्षिक',

        'Maintain standing water (2-5 cm) during growth. Apply nitrogen in splits.': 'वाढीच्या काळात स्थिर पाणी (२-५ सेमी) ठेवा. नत्र विभागून द्या.',
        'Needs cool weather for early growth and warm for ripening.': 'सुरुवातीच्या वाढीसाठी थंड हवामान आणि पिकण्यासाठी उबदार हवामान आवश्यक आहे.',
        'Avoid waterlogging at all stages. Ensure adequate phosphorus.': 'कोणत्याही टप्प्यावर पाणी साचू देऊ नका. पुरेसे स्फुरद सुनिश्चित करा.',
        'Requires 210 frost-free days. Avoid excess irrigation.': '२१० दंवमुक्त दिवस आवश्यक. जास्त सिंचन टाळा.',
        'Heavy feeder. Needs frequent irrigation and weed control.': 'खूप खत लागते. वारंवार सिंचन आणि तण नियंत्रणाची आवश्यकता आहे.',
        'Ensure well-drained soil for easy peg penetration.': 'मुळे सहज आत जाण्यासाठी पाण्याचा चांगला निचरा होणारी माती सुनिश्चित करा.',
        'Highly sensitive to waterlogging. Needs limited irrigation.': 'पाणी साचण्यास अत्यंत संवेदनशील. मर्यादित सिंचन आवश्यक.',
        'Ensure good drainage. Responds well to phosphorus.': 'पाण्याचा चांगला निचरा सुनिश्चित करा. स्फुरदला चांगला प्रतिसाद.',

        'footer_credits': '© २०२६ स्मार्ट पीक शिफारस. भारतीय शेतकऱ्यांसाठी डिझाइन केलेले 👨🏽‍🌾'
    },
    'TE': {
        'nav_login': 'లాగిన్',
        'nav_register': 'నమోదు',
        'nav_dashboard': 'డాష్‌బోర్డ్',
        'nav_logout': 'లాగౌట్',
        'app_title': 'స్మార్ట్ పంట',

        'home_title': 'స్మార్ట్ పంట సిఫార్సు వ్యవస్థ',
        'home_desc': 'రైతులు తమ పొలం, నీరు, స్థలం వాతావరణం ఆధారంగా ఉత్తమ పంట ఎంచుకోవడానికి ఈ వేదిక సహాయపడుతుంది. మరింత దిగుబడి సాధించండి.',
        'home_feat1_title': 'నీటి సమాచారం',
        'home_feat1_desc': 'స్థానిక వర్షపాతం, నీటి లభ్యత ఆధారంగా విశ్లేషిస్తుంది.',
        'home_feat2_title': 'నేల స్థితులు',
        'home_feat2_desc': 'నేల రకం, రంగు, పోషకాలను (N-P-K) అంచనా వేస్తుంది.',
        'home_feat3_title': 'వాతావరణం, రుతువు',
        'home_feat3_desc': 'ఖరీఫ్, రబీ, జైద్ సీజన్లకు సరిపడే పంటలను చూపుతుంది.',
        'home_feat4_title': 'గరిష్ట దిగుబడి',
        'home_feat4_desc': 'మీ పొలానికి సరిగ్గా నప్పే అగ్ర 3 సిఫార్సులను పొందండి.',
        'home_cta': 'స్మార్ట్ వ్యవసాయం ప్రారంభించడానికి సిద్ధంగా ఉన్నారా?',

        'reg_title': 'రైతు నమోదు',
        'reg_sub': 'మీ పంట సిఫార్సులను పొందడానికి ఖాతా తెరవండి.',
        'lbl_fullname': 'పూర్తి పేరు',
        'lbl_mobile': 'మొబైల్ నంబర్',
        'lbl_state': 'రాష్ట్రం',
        'lbl_district': 'జిల్లా',
        'lbl_password': 'పాస్‌వర్డ్',
        'btn_register': 'నమోదు చేయండి',
        'txt_already': 'ముందుగానే నమోదు చేసుకున్నారా?',
        'link_login_here': 'ఇక్కడ లాగిన్ అవ్వండి',
        'placeholder_name': 'ఉదా. రమేష్ కుమార్',
        'placeholder_mobile': '10-అంకెల ఫోన్ నంబర్',
        'placeholder_select_state': 'రాష్ట్రాన్ని ఎంచుకోండి',
        'placeholder_select_district': 'జిల్లాను ఎంచుకోండి',
        'placeholder_password': 'బలమైన పాస్‌వర్డ్‌ను సృష్టించండి',

        'log_title': 'పునః స్వాగతం!',
        'log_sub': 'మీ డాష్‌బోర్డ్‌ పొందడానికి లాగిన్ అవ్వండి.',
        'btn_login': 'సురక్షితంగా లాగిన్ అవ్వండి',
        'txt_new': 'కొత్త రైతా?',
        'link_reg_here': 'ఇక్కడ నమోదు చేయండి',
        'link_forgot_pwd': 'పాస్‌వర్డ్ మర్చిపోయారా?',

        'forgot_title': 'పాస్‌వర్డ్ మర్చిపోయాను',
        'forgot_sub': 'OTP పొందడానికి మీ మొబైల్ నంబర్ ఇవ్వండి.',
        'btn_send_otp': 'OTP పంపండి',
        'link_back_login': 'లాగిన్‌కు వెళ్లండి',

        'otp_title': 'OTPని ధృవీకరించండి',
        'otp_sub': 'మీ మొబైల్‌కు వచ్చిన 4 అంకెల OTPని నమోదు చేయండి.',
        'lbl_otp': 'OTP ఇవ్వండి',
        'placeholder_otp': 'ఉదా. 1234',
        'btn_verify': 'OTP నిర్ధారించు',
        'link_resend': 'మళ్ళీ పంపండి',

        'reset_title': 'పాస్‌వర్డ్ మార్చుకోండి',
        'reset_sub': 'మీ ఖాతాకు కొత్త పాస్‌వర్డ్ సృష్టించండి.',
        'lbl_new_password': 'కొత్త పాస్‌వర్డ్',
        'placeholder_new_password': 'కొత్త పాస్‌వర్డ్ నమోదు చేయండి',
        'lbl_confirm_password': 'పాస్‌వర్డ్ నిర్ధారించండి',
        'placeholder_confirm_password': 'కొత్త పాస్‌వర్డ్ మళ్లీ ఇవ్వండి',
        'btn_reset': 'పాస్‌వర్డ్ మార్చు',

        'dash_welcome_sub': "మీ పొలానికి ఉత్తమమైన పంటను కనుగొందాం.",
        'sec_location': 'ప్రదేశం మరియు వాతావరణం',
        'lbl_rainfall': 'వర్షపాతం స్థాయి (మి.మీ)',
        'lbl_season': 'సీజన్ (కాలావధి)',
        'sec_soil': 'నేల వివరాలు',
        'lbl_soil_type': 'నేల రకం',
        'lbl_soil_color': 'నేల రంగు',
        'sec_water': 'నీరు మరియు నేల పోషకాలు',
        'lbl_water_avail': 'నీటి లభ్యత',
        'lbl_low': 'తక్కువ / పొడి',
        'lbl_med': 'మధ్యస్థం',
        'lbl_high': 'సమృద్దిగా',
        'lbl_n': 'నత్రజని (N)',
        'lbl_p': 'భాస్వరం (P)',
        'lbl_k': 'పొటాషియం (K)',
        'btn_get_rec': 'పంట సిఫార్సును పొందండి',

        'res_title': 'ఉత్తమ సిఫార్సులు',
        'res_sub': 'మీ నేల, వాతావరణం మరియు నీటి స్థాయిల ఆధారంగా.',
        'res_choice1': '#1 ఎంపిక',
        'res_suitability': 'అనుకూలత:',
        'res_water_req': 'నీటి అవసరం',
        'res_soil_suit': 'నేల అనుకూలత',
        'res_growth_dur': 'పెరుగుదల వ్యవధి',
        'res_best_season': 'ఉత్తమ సీజన్',
        'res_pro_tip': 'వ్యవసాయ చిట్కా',
        'btn_try_another': 'మరొక సిఫార్సును ప్రయత్నించండి',

        'opt_kharif': 'ఖరీఫ్ (వర్షాకాలం)',
        'opt_rabi': 'రబీ (శీతాకాలం)',
        'opt_summer': 'జైద్ (వేసవి)',
        'opt_loamy': 'గరప నేల',
        'opt_clay': 'బంకమట్టి',
        'opt_sandy': 'ఇసుక నేల',
        'opt_black': 'నల్ల రేగడి',
        'opt_red': 'ఎర్ర నేల',
        'opt_brown': 'గోధుమ వర్ణ నేల',
        'opt_light': 'తేలికపాటి / ఇసుక',

        'Registration successful. Please login.': 'నమోదు విజయవంతమైంది. దయచేసి లాగిన్ అవ్వండి.',
        'Mobile number already registered.': 'మొబైల్ నంబర్ ఇప్పటికే నమోదు చేయబడింది.',
        'Invalid mobile number or password.': 'చెల్లని మొబైల్ నంబర్ లేదా పాస్‌వర్డ్.',

        'Rice': 'వరి', 'Wheat': 'గోధుమ', 'Maize': 'మొక్కజొన్న', 'Cotton': 'పత్తి',
        'Sugarcane': 'చెరకు', 'Groundnut': 'వేరుశెనగ', 'Mustard': 'ఆవాలు', 'Soybean': 'సోయాబీన్',

        'High (1000-1500mm)': 'అధికం (1000-1500మి.మీ)',
        'Medium (450-650mm)': 'మధ్యస్థం (450-650మి.మీ)',
        'Medium (500-800mm)': 'మధ్యస్థం (500-800మి.మీ)',
        'Medium (700-1200mm)': 'మధ్యస్థం (700-1200మి.మీ)',
        'Very High (1500-2500mm)': 'చాలా అధికం (1500-2500మి.మీ)',
        'Low-Medium (500-700mm)': 'తక్కువ-మధ్యస్థం (500-700మి.మీ)',
        'Low (200-400mm)': 'తక్కువ (200-400మి.మీ)',
        'Medium (450-700mm)': 'మధ్యస్థం (450-700మి.మీ)',

        'Clay, Loamy': 'బంకమట్టి, గరప',
        'Loamy, Clay': 'గరప, బంకమట్టి',
        'Sandy, Loamy': 'ఇసుక, గరప',
        'Black, Clay': 'నల్లరేగడి, బంకమట్టి',

        '120-150 days': '120-150 రోజులు',
        '100-120 days': '100-120 రోజులు',
        '90-110 days': '90-110 రోజులు',
        '150-180 days': '150-180 రోజులు',
        '10-18 months': '10-18 నెలలు',

        'Kharif': 'ఖరీఫ్', 'Rabi': 'రబీ', 'Annual': 'వార్షిక',

        'Maintain standing water (2-5 cm) during growth. Apply nitrogen in splits.': 'పెరిగే సమయంలో నిలకడగా నీరు (2-5 సెం.మీ) ఉంచండి. నత్రజనిని దశలవారీగా వేయండి.',
        'Needs cool weather for early growth and warm for ripening.': 'మొదటి దశలో చల్లని వాతావరణం, పక్వానికి రాగా వేడి వాతావరణం అవసరం.',
        'Avoid waterlogging at all stages. Ensure adequate phosphorus.': 'నీరు నిలిచిపోకుండా చూసుకోండి. తగినంత భాస్వరం ఉండేలా చూడండి.',
        'Requires 210 frost-free days. Avoid excess irrigation.': '210 మంచు లేని రోజులు అవసరం. ఎక్కువ నీరు పెట్టకండి.',
        'Heavy feeder. Needs frequent irrigation and weed control.': 'ఎక్కువ పోషకాలు అవసరం. తరచుగా నీరు పెట్టాలి మరియు కలుపు తీయాలి.',
        'Ensure well-drained soil for easy peg penetration.': 'వేర్లు సులభంగా చొచ్చుకుపోయేందుకు నేలలో నీరు నిలువకుండా చూడండి.',
        'Highly sensitive to waterlogging. Needs limited irrigation.': 'నీరు నిలిస్తే త్వరగా దెబ్బతింటుంది. పరిమిత నీరు అవసరం.',
        'Ensure good drainage. Responds well to phosphorus.': 'మంచి నీటి పారుదల కల్పించండి. భాస్వరానికి బాగా స్పందిస్తుంది.',

        'footer_credits': '© 2026 స్మార్ట్ పంట సిఫార్సు. భారతీయ రైతుల కోసం రూపొందించబడింది 👨🏽‍🌾'
    }
};

// India States and Districts Data (Sorted Alphabetically A-Z)
const indiaData = {
    "Andhra Pradesh": ["Anantapur", "Chittoor", "East Godavari", "Guntur", "Krishna", "Kurnool", "Prakasam", "Srikakulam", "Visakhapatnam", "Vizianagaram", "West Godavari", "YSR Kadapa"],
    "Arunachal Pradesh": ["Tawang", "West Kameng", "East Kameng", "Papum Pare", "Kurung Kumey", "Kra Daadi", "Lower Subansiri", "Upper Subansiri", "West Siang", "East Siang", "Siang", "Upper Siang"],
    "Assam": ["Baksa", "Barpeta", "Biswanath", "Bongaigaon", "Cachar", "Charaideo", "Chirang", "Darrang", "Dhemaji", "Dhubri", "Dibrugarh", "Goalpara", "Golaghat", "Hailakandi", "Hojai"],
    "Bihar": ["Araria", "Arwal", "Aurangabad", "Banka", "Begusarai", "Bhagalpur", "Bhojpur", "Buxar", "Darbhanga", "East Champaran", "Gaya", "Gopalganj", "Jamui"],
    "Chhattisgarh": ["Balod", "Baloda Bazar", "Balrampur", "Bastar", "Bemetara", "Bijapur", "Bilaspur", "Dantewada", "Dhamtari", "Durg", "Gariaband", "Janjgir-Champa", "Jashpur", "Kabirdham"],
    "Goa": ["North Goa", "South Goa"],
    "Gujarat": ["Ahmedabad", "Amreli", "Anand", "Aravalli", "Banaskantha", "Bharuch", "Bhavnagar", "Botad", "Chhota Udaipur", "Dahod", "Dang", "Gandhinagar", "Gir Somnath", "Jamnagar"],
    "Haryana": ["Ambala", "Bhiwani", "Charkhi Dadri", "Faridabad", "Fatehabad", "Gurugram", "Hisar", "Jhajjar", "Jind", "Kaithal", "Karnal", "Kurukshetra", "Mahendragarh"],
    "Himachal Pradesh": ["Bilaspur", "Chamba", "Hamirpur", "Kangra", "Kinnaur", "Kullu", "Lahaul and Spiti", "Mandi", "Shimla", "Sirmaur", "Solan", "Una"],
    "Jharkhand": ["Bokaro", "Chatra", "Deoghar", "Dhanbad", "Dumka", "East Singhbhum", "Garhwa", "Giridih", "Godda", "Gumla", "Hazaribagh", "Jamtara", "Khunti", "Koderma", "Latehar"],
    "Karnataka": ["Bagalkot", "Ballari", "Belagavi", "Bengaluru Rural", "Bengaluru Urban", "Bidar", "Chamarajanagar", "Chikkaballapur", "Chikkamagaluru", "Chitradurga", "Dakshina Kannada", "Davanagere", "Dharwad"],
    "Kerala": ["Alappuzha", "Ernakulam", "Idukki", "Kannur", "Kasaragod", "Kollam", "Kottayam", "Kozhikode", "Malappuram", "Palakkad", "Pathanamthitta", "Thiruvananthapuram", "Thrissur", "Wayanad"],
    "Madhya Pradesh": ["Agar Malwa", "Alirajpur", "Anuppur", "Ashoknagar", "Balaghat", "Barwani", "Betul", "Bhind", "Bभोपाल", "Burhanpur", "Chhatarpur", "Chhindwara", "Damoh", "Bhopal"],
    "Maharashtra": ["Ahmednagar", "Akola", "Amravati", "Aurangabad", "Beed", "Bhandara", "Buldhana", "Chandrapur", "Dhule", "Gadchiroli", "Gondia", "Hingoli", "Jalgaon", "Jalna", "Kolhapur", "Latur", "Mumbai City", "Mumbai Suburban", "Nagpur", "Nanded", "Nandurbar", "Nashik", "Osmanabad", "Palghar", "Parbhani", "Pune", "Raigad", "Ratnagiri", "Sangli", "Satara", "Sindhudurg", "Solapur", "Thane", "Wardha", "Washim", "Yavatmal"],
    "Manipur": ["Bishnupur", "Chandel", "Churachandpur", "Imphal East", "Imphal West", "Jiribam", "Kakching", "Kamjong", "Kangpokpi", "Noney", "Pherzawl", "Senapati", "Tamenglong", "Tengnoupal", "Thoubal", "Ukhrul"],
    "Meghalaya": ["East Garo Hills", "East Jaintia Hills", "East Khasi Hills", "North Garo Hills", "Ri Bhoi", "South Garo Hills", "South West Garo Hills", "South West Khasi Hills", "West Garo Hills", "West Jaintia Hills", "West Khasi Hills"],
    "Mizoram": ["Aizawl", "Champhai", "Kolasib", "Lawngtlai", "Lunglei", "Mamit", "Saiha", "Serchhip"],
    "Nagaland": ["Dimapur", "Kiphire", "Kohima", "Longleng", "Mokokchung", "Mon", "Peren", "Phek", "Tuensang", "Wokha", "Zunheboto"],
    "Odisha": ["Angul", "Balangir", "Balasore", "Bargarh", "Bhadrak", "Boudh", "Cuttack", "Deogarh", "Dhenkanal", "Gajapati", "Ganjam", "Jagatsinghpur", "Jajpur", "Jharsuguda", "Kalahandi"],
    "Punjab": ["Amritsar", "Barnala", "Bathinda", "Faridkot", "Fatehgarh Sahib", "Fazilka", "Ferozepur", "Gurdaspur", "Hoshiarpur", "Jalandhar", "Kapurthala", "Ludhiana", "Mansa", "Moga", "Muktsar", "Nawanshahr", "Pathankot", "Patiala", "Rupnagar", "Sangrur", "SAS Nagar", "Tarn Taran"],
    "Rajasthan": ["Ajmer", "Alwar", "Banswara", "Baran", "Barmer", "Bharatpur", "Bhilwara", "Bikaner", "Bundi", "Chittorgarh", "Churu", "Dausa", "Dholpur", "Dungarpur", "Hanumangarh"],
    "Sikkim": ["East Sikkim", "North Sikkim", "South Sikkim", "West Sikkim"],
    "Tamil Nadu": ["Ariyalur", "Chennai", "Coimbatore", "Cuddalore", "Dharmapuri", "Dindigul", "Erode", "Kanchipuram", "Kanyakumari", "Karur", "Krishnagiri", "Madurai", "Nagapattinam", "Namakkal", "Nilgiris"],
    "Telangana": ["Adilabad", "Bhadradri Kothagudem", "Hyderabad", "Jagtial", "Jangaon", "Jayashankar Bhupalpally", "Jogulamba Gadwal", "Kamareddy", "Karimnagar", "Khammam", "Komaram Bheem", "Mahabubabad", "Mahabubnagar", "Mancherial", "Medak", "Medchal", "Mulugu", "Nagarkurnool", "Nalgonda", "Narayanpet", "Nirmal", "Nizamabad", "Peddapalli", "Rajanna Sircilla", "Ranga Reddy", "Sangareddy", "Siddipet", "Suryapet", "Vikarabad", "Wanaparthy", "Warangal Rural", "Warangal Urban", "Yadadri Bhuvanagiri"],
    "Tripura": ["Dhalai", "Gomati", "Khowai", "North Tripura", "Sepahijala", "South Tripura", "Unakoti", "West Tripura"],
    "Uttar Pradesh": ["Agra", "Aligarh", "Allahabad", "Ambedkar Nagar", "Amethi", "Amroha", "Auraiya", "Azamgarh", "Baghpat", "Bahraich", "Ballia", "Balrampur", "Banda", "Barabanki", "Bareilly"],
    "Uttarakhand": ["Almora", "Bageshwar", "Chamoli", "Champawat", "Dehradun", "Haridwar", "Nainital", "Pauri Garhwal", "Pithoragarh", "Rudraprayag", "Tehri Garhwal", "Udham Singh Nagar", "Uttarkashi"],
    "West Bengal": ["Alipurduar", "Bankura", "Birbhum", "Cooch Behar", "Dakshin Dinajpur", "Darjeeling", "Hooghly", "Howrah", "Jalpaiguri", "Jhargram", "Kalimpong", "Kolkata", "Malda", "Murshidabad", "Nadia", "North 24 Parganas", "Paschim Bardhaman", "Paschim Medinipur", "Purba Bardhaman", "Purba Medinipur", "Purulia", "South 24 Parganas", "Uttar Dinajpur"]
};

// --- Language Switching Logic ---
function switchLanguage() {
    const langSelector = document.getElementById('langSelector');
    if (!langSelector) return;

    // Store selected language in local storage
    const selectedLang = langSelector.value;
    localStorage.setItem('preferredLang', selectedLang);

    // Apply translations
    applyTranslations(selectedLang);
}

function applyTranslations(langCode) {
    const dict = translations[langCode] || translations['EN']; // Fallback to EN string if missing

    const elements = document.querySelectorAll('[data-i18n]');
    elements.forEach(el => {
        const key = el.getAttribute('data-i18n');

        // Use translation if exists, otherwise try English, otherwise leave alone
        const translatedText = dict[key] || translations['EN'][key];

        if (translatedText) {
            // Check if it's an input with placeholder
            if (el.tagName === 'INPUT' && el.hasAttribute('placeholder') && !el.hasAttribute('data-i18n-inner')) {
                el.placeholder = translatedText;
            } else {
                // Ensure we don't destroy inner HTML like icons if data-i18n is on a parent tag.
                // It's best practice to put data-i18n on a span specifically for the text.
                let hasTextNodes = false;
                el.childNodes.forEach(node => {
                    // Only replace text nodes, leaving element nodes (like <i>) untouched
                    if (node.nodeType === Node.TEXT_NODE && node.nodeValue.trim() !== '') {
                        node.nodeValue = " " + translatedText + " ";
                        hasTextNodes = true;
                    }
                });
                // Fallback for empty spans or tags where we just want to replace exactly
                if (el.childNodes.length === 0 || (!hasTextNodes && el.childNodes.length === 1 && el.childNodes[0].nodeType === Node.ELEMENT_NODE === false)) {
                    el.textContent = translatedText;
                }
            }
        }
    });

    // Special handling for options tags inside selects which might need direct text modification
    document.querySelectorAll('option[data-i18n]').forEach(opt => {
        const key = opt.getAttribute('data-i18n');
        const translatedText = dict[key] || translations['EN'][key];
        if (translatedText) opt.textContent = translatedText;
    });
}

// --- Dynamics State and District Dropdown Logic ---
function populateStates() {
    const stateSelect = document.getElementById('stateSelect');
    if (!stateSelect) return;

    // Clear existing
    stateSelect.innerHTML = `<option value="" disabled selected data-i18n="placeholder_select_state">Select State</option>`;

    // States are already ordered alphabetically in the indiaData keys, but we sort keys to be sure
    const states = Object.keys(indiaData).sort();

    states.forEach(state => {
        const option = document.createElement('option');
        option.value = state;
        option.textContent = state;
        stateSelect.appendChild(option);
    });
}

function updateDistricts() {
    const stateSelect = document.getElementById('stateSelect');
    const districtSelect = document.getElementById('districtSelect');

    if (!stateSelect || !districtSelect) return;

    const selectedState = stateSelect.value;
    const districts = indiaData[selectedState] || [];

    // Clear and populate districts (sorted A-Z)
    districtSelect.innerHTML = `<option value="" disabled selected data-i18n="placeholder_select_district">Select District</option>`;
    districts.sort().forEach(district => {
        const option = document.createElement('option');
        option.value = district;
        option.textContent = district;
        districtSelect.appendChild(option);
    });

    // Re-apply language to placeholders inside new options if necessary
    const currentLang = localStorage.getItem('preferredLang') || 'EN';
    applyTranslations(currentLang);
}


// --- Initialization ---
document.addEventListener('DOMContentLoaded', () => {
    // 1. Language Init
    const langSelector = document.getElementById('langSelector');
    if (langSelector) {
        langSelector.addEventListener('change', switchLanguage);
        const currentLang = localStorage.getItem('preferredLang') || 'EN';
        langSelector.value = currentLang;
        applyTranslations(currentLang);
    }

    // 2. State/District Init
    const stateSelect = document.getElementById('stateSelect');
    if (stateSelect) {
        populateStates();
        stateSelect.addEventListener('change', updateDistricts);

        // If there's an existing state value (e.g., from server-side rendering during validation error), select it
        const existingState = stateSelect.getAttribute('data-existing-value');
        if (existingState) {
            stateSelect.value = existingState;
            updateDistricts(); // populate districts

            const districtSelect = document.getElementById('districtSelect');
            const existingDistrict = districtSelect.getAttribute('data-existing-value');
            if (existingDistrict) {
                districtSelect.value = existingDistrict;
            }
        }
    }
});
