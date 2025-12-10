(globalThis.TURBOPACK || (globalThis.TURBOPACK = [])).push([typeof document === "object" ? document.currentScript : undefined,
"[project]/src/app/application/page.tsx [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "default",
    ()=>FullApplicationPage
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$navigation$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/navigation.js [app-client] (ecmascript)");
;
var _s = __turbopack_context__.k.signature();
"use client";
;
;
function FullApplicationPage() {
    _s();
    const router = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$navigation$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRouter"])();
    const searchParams = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$navigation$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useSearchParams"])();
    // Get previous data from results page
    const estLoan = Number(searchParams.get('estLoan')) || 0;
    const fhaLimit = Number(searchParams.get('fhaLimit')) || 0;
    const dti = Number(searchParams.get('dti')) || 0;
    // Stage management - Start at Stage 2 (index 0 in our shortened array)
    const [currentStage, setCurrentStage] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(0);
    // Form data for Stage 2 and Stage 3 only
    const [formData, setFormData] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])({
        // Stage 2 - Value Building
        timeline: "",
        units: "",
        employment_income: [],
        employment_income_other: "",
        debts_breakdown: {},
        current_rent: "",
        savings: "",
        // Stage 3 - Contact Gate
        email: "",
        phone: "",
        dob: "",
        ssn: "",
        consents: []
    });
    const updateFormData = (field, value)=>{
        setFormData((prev)=>({
                ...prev,
                [field]: value
            }));
    };
    const nextStage = ()=>{
        if (currentStage < stages.length - 1) {
            setCurrentStage(currentStage + 1);
        }
    };
    const prevStage = ()=>{
        if (currentStage > 0) {
            setCurrentStage(currentStage - 1);
        }
    };
    // Stage definitions based on HBH_DQF_v10_complete.json - Starting from Stage 2
    const stages = [
        {
            title: "Tell us more about your situation",
            questions: [
                {
                    id: "timeline",
                    type: "single_select",
                    label: "When do you plan to buy your home?",
                    options: [
                        {
                            value: "0-3months",
                            label: "0-3 months"
                        },
                        {
                            value: "3-6months",
                            label: "3-6 months"
                        },
                        {
                            value: "6-12months",
                            label: "6-12 months"
                        },
                        {
                            value: "12+months",
                            label: "More than 12 months"
                        },
                        {
                            value: "just-exploring",
                            label: "Just exploring"
                        }
                    ]
                },
                {
                    id: "units",
                    type: "single_select",
                    label: "How many units will your home have?",
                    options: [
                        {
                            value: "1",
                            label: "Single family home (1 unit)"
                        },
                        {
                            value: "2",
                            label: "Duplex (2 units)"
                        },
                        {
                            value: "3",
                            label: "Triplex (3 units)"
                        },
                        {
                            value: "4",
                            label: "Fourplex (4 units)"
                        }
                    ]
                },
                {
                    id: "employment_income",
                    type: "multi_select",
                    label: "What types of income do you have?",
                    options: [
                        {
                            value: "w2",
                            label: "Wage or Salary (W-2 Employment)"
                        },
                        {
                            value: "self-employed",
                            label: "Self-Employed"
                        },
                        {
                            value: "1099",
                            label: "Independent Contractor (1099)"
                        },
                        {
                            value: "investment",
                            label: "Investment Income (Dividends, Crypto Staking, etc.)"
                        },
                        {
                            value: "retirement",
                            label: "Social Security Income, Pension, Retirement Benefits"
                        },
                        {
                            value: "disability",
                            label: "Disability, Injury, or Military Benefits"
                        },
                        {
                            value: "other",
                            label: "Other (Please Explain)"
                        }
                    ]
                },
                {
                    id: "current_rent",
                    type: "currency",
                    label: "What is your current monthly rent?",
                    placeholder: "1,500"
                },
                {
                    id: "savings",
                    type: "single_select",
                    label: "How much do you have saved for closing costs? (It's okay if you don't)",
                    options: [
                        {
                            value: "0-1000",
                            label: "$0-1,000"
                        },
                        {
                            value: "1000-5000",
                            label: "$1,000-5,000"
                        },
                        {
                            value: "5000-10000",
                            label: "$5,000-10,000"
                        },
                        {
                            value: "10000+",
                            label: "$10,000+"
                        }
                    ]
                }
            ]
        },
        {
            title: "Contact information",
            questions: [
                {
                    id: "email",
                    type: "email",
                    label: "Email",
                    placeholder: "your.email@example.com"
                },
                {
                    id: "phone",
                    type: "phone",
                    label: "Mobile (optional)",
                    placeholder: "(555) 123-4567",
                    optional: true
                },
                {
                    id: "dob",
                    type: "date",
                    label: "Date of birth"
                },
                {
                    id: "ssn",
                    type: "ssn",
                    label: "Social Security Number",
                    placeholder: "123-45-6789"
                },
                {
                    id: "consents",
                    type: "checkbox_group",
                    label: "Permissions",
                    options: [
                        {
                            value: "terms",
                            label: "I agree to the terms of service"
                        }
                    ]
                }
            ]
        }
    ];
    const currentStageData = stages[currentStage];
    const progress = (currentStage + 1) / stages.length * 100;
    const renderQuestion = (question)=>{
        const value = formData[question.id];
        switch(question.type){
            case "text":
                return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("input", {
                    className: "input",
                    type: "text",
                    value: value,
                    onChange: (e)=>updateFormData(question.id, e.target.value),
                    placeholder: question.placeholder
                }, void 0, false, {
                    fileName: "[project]/src/app/application/page.tsx",
                    lineNumber: 162,
                    columnNumber: 11
                }, this);
            case "currency":
                return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("input", {
                    className: "input",
                    type: "text",
                    value: value,
                    onChange: (e)=>updateFormData(question.id, e.target.value),
                    placeholder: question.placeholder,
                    inputMode: "numeric"
                }, void 0, false, {
                    fileName: "[project]/src/app/application/page.tsx",
                    lineNumber: 173,
                    columnNumber: 11
                }, this);
            case "email":
                return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("input", {
                    className: "input",
                    type: "email",
                    value: value,
                    onChange: (e)=>updateFormData(question.id, e.target.value),
                    placeholder: question.placeholder
                }, void 0, false, {
                    fileName: "[project]/src/app/application/page.tsx",
                    lineNumber: 185,
                    columnNumber: 11
                }, this);
            case "phone":
                return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("input", {
                    className: "input",
                    type: "tel",
                    value: value,
                    onChange: (e)=>updateFormData(question.id, e.target.value),
                    placeholder: question.placeholder
                }, void 0, false, {
                    fileName: "[project]/src/app/application/page.tsx",
                    lineNumber: 196,
                    columnNumber: 11
                }, this);
            case "date":
                return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("input", {
                    className: "input",
                    type: "date",
                    value: value,
                    onChange: (e)=>updateFormData(question.id, e.target.value)
                }, void 0, false, {
                    fileName: "[project]/src/app/application/page.tsx",
                    lineNumber: 207,
                    columnNumber: 11
                }, this);
            case "ssn":
                return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("input", {
                    className: "input",
                    type: "text",
                    value: value,
                    onChange: (e)=>{
                        // Format SSN as user types (123-45-6789)
                        let formatted = e.target.value.replace(/\D/g, ''); // Remove non-digits
                        if (formatted.length >= 6) {
                            formatted = formatted.substring(0, 3) + '-' + formatted.substring(3, 5) + '-' + formatted.substring(5, 9);
                        } else if (formatted.length >= 4) {
                            formatted = formatted.substring(0, 3) + '-' + formatted.substring(3);
                        }
                        updateFormData(question.id, formatted);
                    },
                    placeholder: question.placeholder,
                    maxLength: 11
                }, void 0, false, {
                    fileName: "[project]/src/app/application/page.tsx",
                    lineNumber: 217,
                    columnNumber: 11
                }, this);
            case "boolean":
            case "single_select":
                var _question_options;
                return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("select", {
                    className: "input",
                    value: value,
                    onChange: (e)=>updateFormData(question.id, e.target.value),
                    children: [
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("option", {
                            value: "",
                            children: "Select an option..."
                        }, void 0, false, {
                            fileName: "[project]/src/app/application/page.tsx",
                            lineNumber: 244,
                            columnNumber: 13
                        }, this),
                        (_question_options = question.options) === null || _question_options === void 0 ? void 0 : _question_options.map((option)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("option", {
                                value: option.value,
                                children: option.label
                            }, option.value, false, {
                                fileName: "[project]/src/app/application/page.tsx",
                                lineNumber: 246,
                                columnNumber: 15
                            }, this))
                    ]
                }, void 0, true, {
                    fileName: "[project]/src/app/application/page.tsx",
                    lineNumber: 239,
                    columnNumber: 11
                }, this);
            case "multi_select":
                var _question_options1;
                return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    className: "space-y-6",
                    children: [
                        (_question_options1 = question.options) === null || _question_options1 === void 0 ? void 0 : _question_options1.map((option)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("label", {
                                className: "flex items-center gap-4 py-2",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("input", {
                                        type: "checkbox",
                                        checked: value.includes(option.value),
                                        onChange: (e)=>{
                                            const currentValues = value;
                                            if (e.target.checked) {
                                                updateFormData(question.id, [
                                                    ...currentValues,
                                                    option.value
                                                ]);
                                            } else {
                                                updateFormData(question.id, currentValues.filter((v)=>v !== option.value));
                                                // Clear the "other" explanation if "other" is unchecked
                                                if (option.value === "other") {
                                                    updateFormData("employment_income_other", "");
                                                }
                                            }
                                        }
                                    }, void 0, false, {
                                        fileName: "[project]/src/app/application/page.tsx",
                                        lineNumber: 258,
                                        columnNumber: 17
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                        children: option.label
                                    }, void 0, false, {
                                        fileName: "[project]/src/app/application/page.tsx",
                                        lineNumber: 274,
                                        columnNumber: 17
                                    }, this)
                                ]
                            }, option.value, true, {
                                fileName: "[project]/src/app/application/page.tsx",
                                lineNumber: 257,
                                columnNumber: 15
                            }, this)),
                        question.id === "employment_income" && value.includes("other") && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            className: "mt-3 ml-6",
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("label", {
                                    className: "label",
                                    children: "Please explain:"
                                }, void 0, false, {
                                    fileName: "[project]/src/app/application/page.tsx",
                                    lineNumber: 281,
                                    columnNumber: 17
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("input", {
                                    className: "input",
                                    type: "text",
                                    value: formData.employment_income_other,
                                    onChange: (e)=>updateFormData("employment_income_other", e.target.value),
                                    placeholder: "Describe your other income source..."
                                }, void 0, false, {
                                    fileName: "[project]/src/app/application/page.tsx",
                                    lineNumber: 282,
                                    columnNumber: 17
                                }, this)
                            ]
                        }, void 0, true, {
                            fileName: "[project]/src/app/application/page.tsx",
                            lineNumber: 280,
                            columnNumber: 15
                        }, this)
                    ]
                }, void 0, true, {
                    fileName: "[project]/src/app/application/page.tsx",
                    lineNumber: 255,
                    columnNumber: 11
                }, this);
            case "checkbox_group":
                var _question_options2;
                return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    className: "space-y-2",
                    children: (_question_options2 = question.options) === null || _question_options2 === void 0 ? void 0 : _question_options2.map((option)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("label", {
                            className: "flex items-center gap-2",
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("input", {
                                    type: "checkbox",
                                    checked: value.includes(option.value),
                                    onChange: (e)=>{
                                        const currentValues = value;
                                        if (e.target.checked) {
                                            updateFormData(question.id, [
                                                ...currentValues,
                                                option.value
                                            ]);
                                        } else {
                                            updateFormData(question.id, currentValues.filter((v)=>v !== option.value));
                                        }
                                    }
                                }, void 0, false, {
                                    fileName: "[project]/src/app/application/page.tsx",
                                    lineNumber: 299,
                                    columnNumber: 17
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                    children: option.label
                                }, void 0, false, {
                                    fileName: "[project]/src/app/application/page.tsx",
                                    lineNumber: 311,
                                    columnNumber: 17
                                }, this)
                            ]
                        }, option.value, true, {
                            fileName: "[project]/src/app/application/page.tsx",
                            lineNumber: 298,
                            columnNumber: 15
                        }, this))
                }, void 0, false, {
                    fileName: "[project]/src/app/application/page.tsx",
                    lineNumber: 296,
                    columnNumber: 11
                }, this);
            default:
                return null;
        }
    };
    const canProceed = ()=>{
        const currentQuestions = currentStageData.questions;
        return currentQuestions.every((question)=>{
            const value = formData[question.id];
            // Skip validation for optional fields
            if (question.optional) {
                return true;
            }
            if (question.type === "multi_select" || question.type === "checkbox_group") {
                const isValid = Array.isArray(value) && value.length > 0;
                // Special validation for employment_income with "other" option
                if (question.id === "employment_income" && isValid) {
                    const selectedValues = value;
                    if (selectedValues.includes("other")) {
                        // If "other" is selected, the explanation field must be filled
                        return formData.employment_income_other && formData.employment_income_other.trim() !== "";
                    }
                }
                return isValid;
            }
            return value && value !== "";
        });
    };
    const handleSubmit = async ()=>{
        // Here you would submit the full application data
        console.log("Full application data:", formData);
        // For now, just show a success message
        alert("Application submitted successfully! A loan officer will contact you soon.");
    };
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        className: "w-full overflow-x-hidden",
        style: {
            backgroundColor: 'var(--bg)',
            maxWidth: '100vw',
            width: '100%',
            position: 'relative',
            minHeight: '100vh'
        },
        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("main", {
            className: "w-full max-w-2xl mx-auto px-4 py-8 flex flex-col items-center",
            style: {
                maxWidth: 'min(640px, calc(100vw - 32px))',
                width: '100%'
            },
            children: [
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    className: "mb-8 w-full",
                    children: [
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            className: "w-full bg-gray-200 rounded-full h-2",
                            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "h-2 rounded-full transition-all duration-300",
                                style: {
                                    backgroundColor: 'var(--primary)',
                                    width: "".concat(progress, "%")
                                }
                            }, void 0, false, {
                                fileName: "[project]/src/app/application/page.tsx",
                                lineNumber: 363,
                                columnNumber: 13
                            }, this)
                        }, void 0, false, {
                            fileName: "[project]/src/app/application/page.tsx",
                            lineNumber: 362,
                            columnNumber: 11
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                            className: "text-sm mt-2 text-center",
                            style: {
                                color: 'var(--txt-muted)'
                            },
                            children: [
                                "Step ",
                                currentStage + 1,
                                " of ",
                                stages.length
                            ]
                        }, void 0, true, {
                            fileName: "[project]/src/app/application/page.tsx",
                            lineNumber: 368,
                            columnNumber: 11
                        }, this)
                    ]
                }, void 0, true, {
                    fileName: "[project]/src/app/application/page.tsx",
                    lineNumber: 361,
                    columnNumber: 9
                }, this),
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    className: "card w-full",
                    children: [
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h1", {
                            className: "text-2xl font-bold mb-6",
                            style: {
                                color: 'var(--txt)'
                            },
                            children: currentStageData.title
                        }, void 0, false, {
                            fileName: "[project]/src/app/application/page.tsx",
                            lineNumber: 374,
                            columnNumber: 9
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            className: "space-y-6",
                            children: currentStageData.questions.map((question)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    children: [
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("label", {
                                            className: "label",
                                            children: question.label
                                        }, void 0, false, {
                                            fileName: "[project]/src/app/application/page.tsx",
                                            lineNumber: 381,
                                            columnNumber: 15
                                        }, this),
                                        renderQuestion(question)
                                    ]
                                }, question.id, true, {
                                    fileName: "[project]/src/app/application/page.tsx",
                                    lineNumber: 380,
                                    columnNumber: 13
                                }, this))
                        }, void 0, false, {
                            fileName: "[project]/src/app/application/page.tsx",
                            lineNumber: 378,
                            columnNumber: 9
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            className: "flex justify-between items-center mt-8 gap-2 w-full flex-wrap sm:flex-nowrap sm:gap-4",
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                    className: "btn flex-shrink-0",
                                    onClick: prevStage,
                                    disabled: currentStage === 0,
                                    style: currentStage === 0 ? {
                                        opacity: 0.5,
                                        cursor: 'not-allowed'
                                    } : {},
                                    children: "← Previous"
                                }, void 0, false, {
                                    fileName: "[project]/src/app/application/page.tsx",
                                    lineNumber: 388,
                                    columnNumber: 11
                                }, this),
                                currentStage < stages.length - 1 ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                    className: "btn-primary flex-shrink-0",
                                    onClick: nextStage,
                                    disabled: !canProceed(),
                                    style: !canProceed() ? {
                                        backgroundColor: 'var(--txt-muted)',
                                        cursor: 'not-allowed'
                                    } : {},
                                    children: "Next →"
                                }, void 0, false, {
                                    fileName: "[project]/src/app/application/page.tsx",
                                    lineNumber: 398,
                                    columnNumber: 13
                                }, this) : /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                    className: "btn-primary flex-shrink-0",
                                    onClick: handleSubmit,
                                    disabled: !canProceed(),
                                    style: !canProceed() ? {
                                        backgroundColor: 'var(--txt-muted)',
                                        cursor: 'not-allowed'
                                    } : {},
                                    children: "Submit Application"
                                }, void 0, false, {
                                    fileName: "[project]/src/app/application/page.tsx",
                                    lineNumber: 407,
                                    columnNumber: 13
                                }, this)
                            ]
                        }, void 0, true, {
                            fileName: "[project]/src/app/application/page.tsx",
                            lineNumber: 387,
                            columnNumber: 9
                        }, this)
                    ]
                }, void 0, true, {
                    fileName: "[project]/src/app/application/page.tsx",
                    lineNumber: 373,
                    columnNumber: 9
                }, this)
            ]
        }, void 0, true, {
            fileName: "[project]/src/app/application/page.tsx",
            lineNumber: 359,
            columnNumber: 7
        }, this)
    }, void 0, false, {
        fileName: "[project]/src/app/application/page.tsx",
        lineNumber: 358,
        columnNumber: 5
    }, this);
}
_s(FullApplicationPage, "4YvMcGJ+YISBL31pk2MkMSBhGoE=", false, function() {
    return [
        __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$navigation$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRouter"],
        __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$navigation$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useSearchParams"]
    ];
});
_c = FullApplicationPage;
var _c;
__turbopack_context__.k.register(_c, "FullApplicationPage");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/node_modules/next/dist/compiled/react/cjs/react-jsx-dev-runtime.development.js [app-client] (ecmascript)", ((__turbopack_context__, module, exports) => {
"use strict";

/**
 * @license React
 * react-jsx-dev-runtime.development.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */ var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$build$2f$polyfills$2f$process$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = /*#__PURE__*/ __turbopack_context__.i("[project]/node_modules/next/dist/build/polyfills/process.js [app-client] (ecmascript)");
"use strict";
"production" !== ("TURBOPACK compile-time value", "development") && function() {
    function getComponentNameFromType(type) {
        if (null == type) return null;
        if ("function" === typeof type) return type.$$typeof === REACT_CLIENT_REFERENCE ? null : type.displayName || type.name || null;
        if ("string" === typeof type) return type;
        switch(type){
            case REACT_FRAGMENT_TYPE:
                return "Fragment";
            case REACT_PROFILER_TYPE:
                return "Profiler";
            case REACT_STRICT_MODE_TYPE:
                return "StrictMode";
            case REACT_SUSPENSE_TYPE:
                return "Suspense";
            case REACT_SUSPENSE_LIST_TYPE:
                return "SuspenseList";
            case REACT_ACTIVITY_TYPE:
                return "Activity";
        }
        if ("object" === typeof type) switch("number" === typeof type.tag && console.error("Received an unexpected object in getComponentNameFromType(). This is likely a bug in React. Please file an issue."), type.$$typeof){
            case REACT_PORTAL_TYPE:
                return "Portal";
            case REACT_CONTEXT_TYPE:
                return type.displayName || "Context";
            case REACT_CONSUMER_TYPE:
                return (type._context.displayName || "Context") + ".Consumer";
            case REACT_FORWARD_REF_TYPE:
                var innerType = type.render;
                type = type.displayName;
                type || (type = innerType.displayName || innerType.name || "", type = "" !== type ? "ForwardRef(" + type + ")" : "ForwardRef");
                return type;
            case REACT_MEMO_TYPE:
                return innerType = type.displayName || null, null !== innerType ? innerType : getComponentNameFromType(type.type) || "Memo";
            case REACT_LAZY_TYPE:
                innerType = type._payload;
                type = type._init;
                try {
                    return getComponentNameFromType(type(innerType));
                } catch (x) {}
        }
        return null;
    }
    function testStringCoercion(value) {
        return "" + value;
    }
    function checkKeyStringCoercion(value) {
        try {
            testStringCoercion(value);
            var JSCompiler_inline_result = !1;
        } catch (e) {
            JSCompiler_inline_result = !0;
        }
        if (JSCompiler_inline_result) {
            JSCompiler_inline_result = console;
            var JSCompiler_temp_const = JSCompiler_inline_result.error;
            var JSCompiler_inline_result$jscomp$0 = "function" === typeof Symbol && Symbol.toStringTag && value[Symbol.toStringTag] || value.constructor.name || "Object";
            JSCompiler_temp_const.call(JSCompiler_inline_result, "The provided key is an unsupported type %s. This value must be coerced to a string before using it here.", JSCompiler_inline_result$jscomp$0);
            return testStringCoercion(value);
        }
    }
    function getTaskName(type) {
        if (type === REACT_FRAGMENT_TYPE) return "<>";
        if ("object" === typeof type && null !== type && type.$$typeof === REACT_LAZY_TYPE) return "<...>";
        try {
            var name = getComponentNameFromType(type);
            return name ? "<" + name + ">" : "<...>";
        } catch (x) {
            return "<...>";
        }
    }
    function getOwner() {
        var dispatcher = ReactSharedInternals.A;
        return null === dispatcher ? null : dispatcher.getOwner();
    }
    function UnknownOwner() {
        return Error("react-stack-top-frame");
    }
    function hasValidKey(config) {
        if (hasOwnProperty.call(config, "key")) {
            var getter = Object.getOwnPropertyDescriptor(config, "key").get;
            if (getter && getter.isReactWarning) return !1;
        }
        return void 0 !== config.key;
    }
    function defineKeyPropWarningGetter(props, displayName) {
        function warnAboutAccessingKey() {
            specialPropKeyWarningShown || (specialPropKeyWarningShown = !0, console.error("%s: `key` is not a prop. Trying to access it will result in `undefined` being returned. If you need to access the same value within the child component, you should pass it as a different prop. (https://react.dev/link/special-props)", displayName));
        }
        warnAboutAccessingKey.isReactWarning = !0;
        Object.defineProperty(props, "key", {
            get: warnAboutAccessingKey,
            configurable: !0
        });
    }
    function elementRefGetterWithDeprecationWarning() {
        var componentName = getComponentNameFromType(this.type);
        didWarnAboutElementRef[componentName] || (didWarnAboutElementRef[componentName] = !0, console.error("Accessing element.ref was removed in React 19. ref is now a regular prop. It will be removed from the JSX Element type in a future release."));
        componentName = this.props.ref;
        return void 0 !== componentName ? componentName : null;
    }
    function ReactElement(type, key, props, owner, debugStack, debugTask) {
        var refProp = props.ref;
        type = {
            $$typeof: REACT_ELEMENT_TYPE,
            type: type,
            key: key,
            props: props,
            _owner: owner
        };
        null !== (void 0 !== refProp ? refProp : null) ? Object.defineProperty(type, "ref", {
            enumerable: !1,
            get: elementRefGetterWithDeprecationWarning
        }) : Object.defineProperty(type, "ref", {
            enumerable: !1,
            value: null
        });
        type._store = {};
        Object.defineProperty(type._store, "validated", {
            configurable: !1,
            enumerable: !1,
            writable: !0,
            value: 0
        });
        Object.defineProperty(type, "_debugInfo", {
            configurable: !1,
            enumerable: !1,
            writable: !0,
            value: null
        });
        Object.defineProperty(type, "_debugStack", {
            configurable: !1,
            enumerable: !1,
            writable: !0,
            value: debugStack
        });
        Object.defineProperty(type, "_debugTask", {
            configurable: !1,
            enumerable: !1,
            writable: !0,
            value: debugTask
        });
        Object.freeze && (Object.freeze(type.props), Object.freeze(type));
        return type;
    }
    function jsxDEVImpl(type, config, maybeKey, isStaticChildren, debugStack, debugTask) {
        var children = config.children;
        if (void 0 !== children) if (isStaticChildren) if (isArrayImpl(children)) {
            for(isStaticChildren = 0; isStaticChildren < children.length; isStaticChildren++)validateChildKeys(children[isStaticChildren]);
            Object.freeze && Object.freeze(children);
        } else console.error("React.jsx: Static children should always be an array. You are likely explicitly calling React.jsxs or React.jsxDEV. Use the Babel transform instead.");
        else validateChildKeys(children);
        if (hasOwnProperty.call(config, "key")) {
            children = getComponentNameFromType(type);
            var keys = Object.keys(config).filter(function(k) {
                return "key" !== k;
            });
            isStaticChildren = 0 < keys.length ? "{key: someKey, " + keys.join(": ..., ") + ": ...}" : "{key: someKey}";
            didWarnAboutKeySpread[children + isStaticChildren] || (keys = 0 < keys.length ? "{" + keys.join(": ..., ") + ": ...}" : "{}", console.error('A props object containing a "key" prop is being spread into JSX:\n  let props = %s;\n  <%s {...props} />\nReact keys must be passed directly to JSX without using spread:\n  let props = %s;\n  <%s key={someKey} {...props} />', isStaticChildren, children, keys, children), didWarnAboutKeySpread[children + isStaticChildren] = !0);
        }
        children = null;
        void 0 !== maybeKey && (checkKeyStringCoercion(maybeKey), children = "" + maybeKey);
        hasValidKey(config) && (checkKeyStringCoercion(config.key), children = "" + config.key);
        if ("key" in config) {
            maybeKey = {};
            for(var propName in config)"key" !== propName && (maybeKey[propName] = config[propName]);
        } else maybeKey = config;
        children && defineKeyPropWarningGetter(maybeKey, "function" === typeof type ? type.displayName || type.name || "Unknown" : type);
        return ReactElement(type, children, maybeKey, getOwner(), debugStack, debugTask);
    }
    function validateChildKeys(node) {
        "object" === typeof node && null !== node && node.$$typeof === REACT_ELEMENT_TYPE && node._store && (node._store.validated = 1);
    }
    var React = __turbopack_context__.r("[project]/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)"), REACT_ELEMENT_TYPE = Symbol.for("react.transitional.element"), REACT_PORTAL_TYPE = Symbol.for("react.portal"), REACT_FRAGMENT_TYPE = Symbol.for("react.fragment"), REACT_STRICT_MODE_TYPE = Symbol.for("react.strict_mode"), REACT_PROFILER_TYPE = Symbol.for("react.profiler"), REACT_CONSUMER_TYPE = Symbol.for("react.consumer"), REACT_CONTEXT_TYPE = Symbol.for("react.context"), REACT_FORWARD_REF_TYPE = Symbol.for("react.forward_ref"), REACT_SUSPENSE_TYPE = Symbol.for("react.suspense"), REACT_SUSPENSE_LIST_TYPE = Symbol.for("react.suspense_list"), REACT_MEMO_TYPE = Symbol.for("react.memo"), REACT_LAZY_TYPE = Symbol.for("react.lazy"), REACT_ACTIVITY_TYPE = Symbol.for("react.activity"), REACT_CLIENT_REFERENCE = Symbol.for("react.client.reference"), ReactSharedInternals = React.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE, hasOwnProperty = Object.prototype.hasOwnProperty, isArrayImpl = Array.isArray, createTask = console.createTask ? console.createTask : function() {
        return null;
    };
    React = {
        react_stack_bottom_frame: function(callStackForError) {
            return callStackForError();
        }
    };
    var specialPropKeyWarningShown;
    var didWarnAboutElementRef = {};
    var unknownOwnerDebugStack = React.react_stack_bottom_frame.bind(React, UnknownOwner)();
    var unknownOwnerDebugTask = createTask(getTaskName(UnknownOwner));
    var didWarnAboutKeySpread = {};
    exports.Fragment = REACT_FRAGMENT_TYPE;
    exports.jsxDEV = function(type, config, maybeKey, isStaticChildren) {
        var trackActualOwner = 1e4 > ReactSharedInternals.recentlyCreatedOwnerStacks++;
        return jsxDEVImpl(type, config, maybeKey, isStaticChildren, trackActualOwner ? Error("react-stack-top-frame") : unknownOwnerDebugStack, trackActualOwner ? createTask(getTaskName(type)) : unknownOwnerDebugTask);
    };
}();
}),
"[project]/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)", ((__turbopack_context__, module, exports) => {
"use strict";

var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$build$2f$polyfills$2f$process$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = /*#__PURE__*/ __turbopack_context__.i("[project]/node_modules/next/dist/build/polyfills/process.js [app-client] (ecmascript)");
'use strict';
if ("TURBOPACK compile-time falsy", 0) //TURBOPACK unreachable
;
else {
    module.exports = __turbopack_context__.r("[project]/node_modules/next/dist/compiled/react/cjs/react-jsx-dev-runtime.development.js [app-client] (ecmascript)");
}
}),
"[project]/node_modules/next/navigation.js [app-client] (ecmascript)", ((__turbopack_context__, module, exports) => {

module.exports = __turbopack_context__.r("[project]/node_modules/next/dist/client/components/navigation.js [app-client] (ecmascript)");
}),
]);

//# sourceMappingURL=_176d0ff8._.js.map