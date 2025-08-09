"use client"

import type React from "react"
import { useState, useEffect, useRef, useCallback } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group"
import { Label } from "@/components/ui/label"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Progress } from "@/components/ui/progress"
import {
  Search,
  BookOpen,
  TrendingUp,
  Target,
  AlertTriangle,
  Award,
  Watch,
  ShoppingCart,
  Activity,
  Menu,
  X,
  Check,
  Play,
  ArrowRight,
  Zap,
  Shield,
  Users,
  Clock,
  Calculator,
  Heart,
  Smartphone,
  Globe,
  CheckCircle,
  Sparkles,
  Flame,
  Brain,
  Apple,
  TrendingDown,
  BarChart3,
  PieChart,
  Plus,
  Minus,
  Trash2,
  Calendar,
} from "lucide-react"
import Image from "next/image"
import Link from "next/link"

// Enhanced Types
interface CalorieCalculatorData {
  age: number
  gender: "male" | "female"
  height: number // cm
  weight: number // kg
  activityLevel: "sedentary" | "light" | "moderate" | "active" | "very_active"
  goal: "lose" | "maintain" | "gain"
  weightGoal?: number // kg
  bodyFat?: number // percentage
}

interface CalorieResults {
  bmr: number
  tdee: number
  goalCalories: number
  macros: {
    protein: { grams: number; calories: number; percentage: number }
    carbs: { grams: number; calories: number; percentage: number }
    fat: { grams: number; calories: number; percentage: number }
  }
  timeline: {
    weeks: number
    monthlyWeightChange: number
  }
  waterIntake: number // liters per day
}

interface FoodItem {
  id: string
  name: string
  brand?: string
  calories: number
  protein: number
  carbs: number
  fat: number
  fiber: number
  sugar: number
  sodium: number
  servingSize: string
  category: string
  verified: boolean
}

interface LoggedFood {
  id: string
  food: FoodItem
  quantity: number
  meal: "breakfast" | "lunch" | "dinner" | "snack"
  timestamp: Date
}

interface DailyLog {
  date: string
  foods: LoggedFood[]
  water: number
  exercise: number
  weight?: number
  notes?: string
}

export default function CalorieTrackLanding() {
  // State management
  const [isScrolled, setIsScrolled] = useState(false)
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)
  const [openFaq, setOpenFaq] = useState<number | null>(null)
  const [isLoginOpen, setIsLoginOpen] = useState(false)
  const [isSignupOpen, setIsSignupOpen] = useState(false)
  const [isContactOpen, setIsContactOpen] = useState(false)
  const [isDemoOpen, setIsDemoOpen] = useState(false)
  const [isCalorieLogOpen, setIsCalorieLogOpen] = useState(false)
  const [newsletterEmail, setNewsletterEmail] = useState("")
  const [newsletterStatus, setNewsletterStatus] = useState<"idle" | "loading" | "success" | "error">("idle")
  const [contactForm, setContactForm] = useState({ name: "", email: "", message: "" })
  const [contactStatus, setContactStatus] = useState<"idle" | "loading" | "success" | "error">("idle")
  const [authForm, setAuthForm] = useState({ email: "", password: "", name: "" })
  const [currentTestimonial, setCurrentTestimonial] = useState(0)
  const [searchQuery, setSearchQuery] = useState("")
  const [searchResults, setSearchResults] = useState<FoodItem[]>([])
  const [isSearching, setIsSearching] = useState(false)
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 })
  const [isVisible, setIsVisible] = useState<{ [key: string]: boolean }>({})
  const [animatedStats, setAnimatedStats] = useState({ users: 0, foods: 0, accuracy: 0, integrations: 0 })

  // Enhanced Calculator State
  const [calculatorData, setCalculatorData] = useState<CalorieCalculatorData>({
    age: 25,
    gender: "male",
    height: 175,
    weight: 70,
    activityLevel: "moderate",
    goal: "maintain",
    weightGoal: 70,
    bodyFat: 15,
  })
  const [calculatorResults, setCalculatorResults] = useState<CalorieResults | null>(null)
  const [isCalculating, setIsCalculating] = useState(false)

  // Calorie Tracking State
  const [dailyLog, setDailyLog] = useState<DailyLog>({
    date: new Date().toISOString().split("T")[0],
    foods: [],
    water: 0,
    exercise: 0,
    notes: "",
  })
  const [selectedMeal, setSelectedMeal] = useState<"breakfast" | "lunch" | "dinner" | "snack">("breakfast")
  const [showCalorieDetails, setShowCalorieDetails] = useState(false)

  // Refs for scroll animations
  const heroRef = useRef<HTMLElement>(null)
  const featuresRef = useRef<HTMLElement>(null)
  const calculatorRef = useRef<HTMLElement>(null)

  // Enhanced Food Database
  const foodDatabase: FoodItem[] = [
    // Fruits
    {
      id: "1",
      name: "Apple",
      brand: "Fresh",
      calories: 95,
      protein: 0.5,
      carbs: 25,
      fat: 0.3,
      fiber: 4.4,
      sugar: 19,
      sodium: 2,
      servingSize: "1 medium (182g)",
      category: "Fruits",
      verified: true,
    },
    {
      id: "2",
      name: "Banana",
      brand: "Fresh",
      calories: 121,
      protein: 1.5,
      carbs: 31,
      fat: 0.4,
      fiber: 3.5,
      sugar: 17,
      sodium: 1,
      servingSize: "1 large (136g)",
      category: "Fruits",
      verified: true,
    },
    {
      id: "3",
      name: "Orange",
      brand: "Fresh",
      calories: 85,
      protein: 1.7,
      carbs: 21,
      fat: 0.2,
      fiber: 4.4,
      sugar: 17,
      sodium: 2,
      servingSize: "1 large (184g)",
      category: "Fruits",
      verified: true,
    },
    {
      id: "4",
      name: "Strawberries",
      brand: "Fresh",
      calories: 49,
      protein: 1,
      carbs: 12,
      fat: 0.5,
      fiber: 3,
      sugar: 7,
      sodium: 2,
      servingSize: "1 cup (152g)",
      category: "Fruits",
      verified: true,
    },
    {
      id: "5",
      name: "Blueberries",
      brand: "Fresh",
      calories: 84,
      protein: 1.1,
      carbs: 21,
      fat: 0.5,
      fiber: 3.6,
      sugar: 15,
      sodium: 1,
      servingSize: "1 cup (148g)",
      category: "Fruits",
      verified: true,
    },
    {
      id: "6",
      name: "Avocado",
      brand: "Fresh",
      calories: 234,
      protein: 2.9,
      carbs: 12,
      fat: 21,
      fiber: 10,
      sugar: 1,
      sodium: 10,
      servingSize: "1 medium (150g)",
      category: "Fruits",
      verified: true,
    },
    {
      id: "7",
      name: "Grapes",
      brand: "Fresh",
      calories: 104,
      protein: 1.1,
      carbs: 27,
      fat: 0.2,
      fiber: 1.4,
      sugar: 23,
      sodium: 3,
      servingSize: "1 cup (151g)",
      category: "Fruits",
      verified: true,
    },
    {
      id: "8",
      name: "Pineapple",
      brand: "Fresh",
      calories: 83,
      protein: 0.9,
      carbs: 22,
      fat: 0.2,
      fiber: 2.3,
      sugar: 16,
      sodium: 2,
      servingSize: "1 cup chunks (165g)",
      category: "Fruits",
      verified: true,
    },

    // Vegetables
    {
      id: "9",
      name: "Broccoli",
      brand: "Fresh",
      calories: 25,
      protein: 3,
      carbs: 5,
      fat: 0.3,
      fiber: 2.3,
      sugar: 1.5,
      sodium: 33,
      servingSize: "1 cup chopped (91g)",
      category: "Vegetables",
      verified: true,
    },
    {
      id: "10",
      name: "Spinach",
      brand: "Fresh",
      calories: 7,
      protein: 0.9,
      carbs: 1.1,
      fat: 0.1,
      fiber: 0.7,
      sugar: 0.1,
      sodium: 24,
      servingSize: "1 cup (30g)",
      category: "Vegetables",
      verified: true,
    },
    {
      id: "11",
      name: "Carrots",
      brand: "Fresh",
      calories: 50,
      protein: 1.1,
      carbs: 12,
      fat: 0.3,
      fiber: 3.6,
      sugar: 6,
      sodium: 88,
      servingSize: "1 cup chopped (128g)",
      category: "Vegetables",
      verified: true,
    },
    {
      id: "12",
      name: "Bell Pepper",
      brand: "Fresh",
      calories: 37,
      protein: 1.2,
      carbs: 9,
      fat: 0.3,
      fiber: 3.1,
      sugar: 6,
      sodium: 6,
      servingSize: "1 cup chopped (149g)",
      category: "Vegetables",
      verified: true,
    },
    {
      id: "13",
      name: "Tomato",
      brand: "Fresh",
      calories: 32,
      protein: 1.6,
      carbs: 7,
      fat: 0.4,
      fiber: 2.2,
      sugar: 5,
      sodium: 9,
      servingSize: "1 cup chopped (180g)",
      category: "Vegetables",
      verified: true,
    },
    {
      id: "14",
      name: "Cucumber",
      brand: "Fresh",
      calories: 16,
      protein: 0.7,
      carbs: 4,
      fat: 0.1,
      fiber: 1.5,
      sugar: 2,
      sodium: 2,
      servingSize: "1 cup sliced (119g)",
      category: "Vegetables",
      verified: true,
    },
    {
      id: "15",
      name: "Sweet Potato",
      brand: "Fresh",
      calories: 112,
      protein: 2,
      carbs: 26,
      fat: 0.1,
      fiber: 3.9,
      sugar: 5.4,
      sodium: 7,
      servingSize: "1 medium baked (128g)",
      category: "Vegetables",
      verified: true,
    },

    // Proteins
    {
      id: "16",
      name: "Chicken Breast",
      brand: "Fresh",
      calories: 165,
      protein: 31,
      carbs: 0,
      fat: 3.6,
      fiber: 0,
      sugar: 0,
      sodium: 74,
      servingSize: "100g cooked",
      category: "Proteins",
      verified: true,
    },
    {
      id: "17",
      name: "Salmon",
      brand: "Fresh",
      calories: 208,
      protein: 25,
      carbs: 0,
      fat: 12,
      fiber: 0,
      sugar: 0,
      sodium: 59,
      servingSize: "100g cooked",
      category: "Proteins",
      verified: true,
    },
    {
      id: "18",
      name: "Ground Beef 90/10",
      brand: "Fresh",
      calories: 176,
      protein: 26,
      carbs: 0,
      fat: 8,
      fiber: 0,
      sugar: 0,
      sodium: 75,
      servingSize: "100g cooked",
      category: "Proteins",
      verified: true,
    },
    {
      id: "19",
      name: "Eggs",
      brand: "Fresh",
      calories: 155,
      protein: 13,
      carbs: 1.1,
      fat: 11,
      fiber: 0,
      sugar: 1.1,
      sodium: 124,
      servingSize: "2 large eggs (100g)",
      category: "Proteins",
      verified: true,
    },
    {
      id: "20",
      name: "Greek Yogurt",
      brand: "Plain",
      calories: 130,
      protein: 23,
      carbs: 9,
      fat: 0.4,
      fiber: 0,
      sugar: 9,
      sodium: 56,
      servingSize: "1 cup (245g)",
      category: "Proteins",
      verified: true,
    },
    {
      id: "21",
      name: "Tuna",
      brand: "Canned in water",
      calories: 154,
      protein: 34,
      carbs: 0,
      fat: 1.1,
      fiber: 0,
      sugar: 0,
      sodium: 376,
      servingSize: "1 can (142g)",
      category: "Proteins",
      verified: true,
    },
    {
      id: "22",
      name: "Turkey Breast",
      brand: "Fresh",
      calories: 135,
      protein: 30,
      carbs: 0,
      fat: 1,
      fiber: 0,
      sugar: 0,
      sodium: 1060,
      servingSize: "100g cooked",
      category: "Proteins",
      verified: true,
    },

    // Grains & Carbs
    {
      id: "23",
      name: "Brown Rice",
      brand: "Cooked",
      calories: 216,
      protein: 5,
      carbs: 45,
      fat: 1.8,
      fiber: 3.5,
      sugar: 0.7,
      sodium: 10,
      servingSize: "1 cup cooked (195g)",
      category: "Grains",
      verified: true,
    },
    {
      id: "24",
      name: "Quinoa",
      brand: "Cooked",
      calories: 222,
      protein: 8,
      carbs: 39,
      fat: 3.6,
      fiber: 5.2,
      sugar: 1.6,
      sodium: 13,
      servingSize: "1 cup cooked (185g)",
      category: "Grains",
      verified: true,
    },
    {
      id: "25",
      name: "Oats",
      brand: "Rolled",
      calories: 389,
      protein: 17,
      carbs: 66,
      fat: 7,
      fiber: 11,
      sugar: 1,
      sodium: 5,
      servingSize: "100g dry",
      category: "Grains",
      verified: true,
    },
    {
      id: "26",
      name: "Whole Wheat Bread",
      brand: "Generic",
      calories: 247,
      protein: 13,
      carbs: 41,
      fat: 4.2,
      fiber: 6,
      sugar: 6,
      sodium: 432,
      servingSize: "100g (3-4 slices)",
      category: "Grains",
      verified: true,
    },
    {
      id: "27",
      name: "Pasta",
      brand: "Whole wheat cooked",
      calories: 174,
      protein: 7.5,
      carbs: 37,
      fat: 0.8,
      fiber: 6.3,
      sugar: 2.8,
      sodium: 4,
      servingSize: "1 cup cooked (140g)",
      category: "Grains",
      verified: true,
    },

    // Nuts & Seeds
    {
      id: "28",
      name: "Almonds",
      brand: "Raw",
      calories: 579,
      protein: 21,
      carbs: 22,
      fat: 50,
      fiber: 12,
      sugar: 4.4,
      sodium: 1,
      servingSize: "100g (about 3.5 oz)",
      category: "Nuts",
      verified: true,
    },
    {
      id: "29",
      name: "Walnuts",
      brand: "Raw",
      calories: 654,
      protein: 15,
      carbs: 14,
      fat: 65,
      fiber: 6.7,
      sugar: 2.6,
      sodium: 2,
      servingSize: "100g",
      category: "Nuts",
      verified: true,
    },
    {
      id: "30",
      name: "Peanut Butter",
      brand: "Natural",
      calories: 588,
      protein: 25,
      carbs: 20,
      fat: 50,
      fiber: 8,
      sugar: 9,
      sodium: 17,
      servingSize: "100g",
      category: "Nuts",
      verified: true,
    },
    {
      id: "31",
      name: "Chia Seeds",
      brand: "Raw",
      calories: 486,
      protein: 17,
      carbs: 42,
      fat: 31,
      fiber: 34,
      sugar: 0,
      sodium: 16,
      servingSize: "100g",
      category: "Seeds",
      verified: true,
    },

    // Dairy
    {
      id: "32",
      name: "Milk",
      brand: "2% Fat",
      calories: 122,
      protein: 8,
      carbs: 12,
      fat: 4.8,
      fiber: 0,
      sugar: 12,
      sodium: 115,
      servingSize: "1 cup (244g)",
      category: "Dairy",
      verified: true,
    },
    {
      id: "33",
      name: "Cheddar Cheese",
      brand: "Sharp",
      calories: 403,
      protein: 25,
      carbs: 3.4,
      fat: 33,
      fiber: 0,
      sugar: 0.1,
      sodium: 653,
      servingSize: "100g",
      category: "Dairy",
      verified: true,
    },
    {
      id: "34",
      name: "Cottage Cheese",
      brand: "Low-fat",
      calories: 98,
      protein: 11,
      carbs: 3.4,
      fat: 4.3,
      fiber: 0,
      sugar: 2.7,
      sodium: 364,
      servingSize: "100g",
      category: "Dairy",
      verified: true,
    },

    // Fast Food & Restaurant Items
    {
      id: "35",
      name: "Big Mac",
      brand: "McDonald's",
      calories: 563,
      protein: 25,
      carbs: 45,
      fat: 33,
      fiber: 3,
      sugar: 9,
      sodium: 1040,
      servingSize: "1 burger (230g)",
      category: "Fast Food",
      verified: true,
    },
    {
      id: "36",
      name: "Chicken McNuggets",
      brand: "McDonald's",
      calories: 259,
      protein: 13,
      carbs: 13,
      fat: 18,
      fiber: 1,
      sugar: 0,
      sodium: 414,
      servingSize: "6 pieces (96g)",
      category: "Fast Food",
      verified: true,
    },
    {
      id: "37",
      name: "Whopper",
      brand: "Burger King",
      calories: 657,
      protein: 28,
      carbs: 49,
      fat: 40,
      fiber: 2,
      sugar: 11,
      sodium: 980,
      servingSize: "1 burger (290g)",
      category: "Fast Food",
      verified: true,
    },
    {
      id: "38",
      name: "Pizza Slice",
      brand: "Domino's Pepperoni",
      calories: 298,
      protein: 13,
      carbs: 35,
      fat: 12,
      fiber: 2,
      sugar: 4,
      sodium: 825,
      servingSize: "1 slice (106g)",
      category: "Fast Food",
      verified: true,
    },

    // Beverages
    {
      id: "39",
      name: "Coffee",
      brand: "Black",
      calories: 2,
      protein: 0.3,
      carbs: 0,
      fat: 0,
      fiber: 0,
      sugar: 0,
      sodium: 5,
      servingSize: "1 cup (240ml)",
      category: "Beverages",
      verified: true,
    },
    {
      id: "40",
      name: "Green Tea",
      brand: "Brewed",
      calories: 2,
      protein: 0.5,
      carbs: 0,
      fat: 0,
      fiber: 0,
      sugar: 0,
      sodium: 2,
      servingSize: "1 cup (240ml)",
      category: "Beverages",
      verified: true,
    },
    {
      id: "41",
      name: "Orange Juice",
      brand: "Fresh",
      calories: 112,
      protein: 1.7,
      carbs: 26,
      fat: 0.5,
      fiber: 0.5,
      sugar: 21,
      sodium: 2,
      servingSize: "1 cup (248ml)",
      category: "Beverages",
      verified: true,
    },
    {
      id: "42",
      name: "Coca Cola",
      brand: "Regular",
      calories: 140,
      protein: 0,
      carbs: 39,
      fat: 0,
      fiber: 0,
      sugar: 39,
      sodium: 34,
      servingSize: "12 fl oz (355ml)",
      category: "Beverages",
      verified: true,
    },

    // Snacks & Processed Foods
    {
      id: "43",
      name: "Potato Chips",
      brand: "Lay's Classic",
      calories: 536,
      protein: 7,
      carbs: 50,
      fat: 35,
      fiber: 4.8,
      sugar: 0.3,
      sodium: 525,
      servingSize: "100g",
      category: "Snacks",
      verified: true,
    },
    {
      id: "44",
      name: "Dark Chocolate",
      brand: "70% Cacao",
      calories: 598,
      protein: 8,
      carbs: 46,
      fat: 43,
      fiber: 11,
      sugar: 24,
      sodium: 6,
      servingSize: "100g",
      category: "Snacks",
      verified: true,
    },
    {
      id: "45",
      name: "Granola Bar",
      brand: "Nature Valley",
      calories: 190,
      protein: 4,
      carbs: 29,
      fat: 7,
      fiber: 2,
      sugar: 11,
      sodium: 160,
      servingSize: "2 bars (42g)",
      category: "Snacks",
      verified: true,
    },
  ]

  // Event handlers
  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50)
    }

    const handleMouseMove = (e: MouseEvent) => {
      setMousePosition({ x: e.clientX, y: e.clientY })
    }

    window.addEventListener("scroll", handleScroll)
    window.addEventListener("mousemove", handleMouseMove)

    return () => {
      window.removeEventListener("scroll", handleScroll)
      window.removeEventListener("mousemove", handleMouseMove)
    }
  }, [])

  // Intersection Observer for animations
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setIsVisible((prev) => ({ ...prev, [entry.target.id]: true }))
          }
        })
      },
      { threshold: 0.1 },
    )

    const elements = document.querySelectorAll("[data-animate]")
    elements.forEach((el) => observer.observe(el))

    return () => observer.disconnect()
  }, [])

  // Animate stats counter
  useEffect(() => {
    if (isVisible.stats) {
      const duration = 2000
      const steps = 60
      const stepDuration = duration / steps

      let step = 0
      const timer = setInterval(() => {
        step++
        const progress = step / steps

        setAnimatedStats({
          users: Math.floor(500000 * progress),
          foods: Math.floor(2000000 * progress),
          accuracy: Math.floor(99.2 * progress),
          integrations: Math.floor(50 * progress),
        })

        if (step >= steps) clearInterval(timer)
      }, stepDuration)

      return () => clearInterval(timer)
    }
  }, [isVisible.stats])

  // Auto-rotate testimonials
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentTestimonial((prev) => (prev + 1) % testimonials.length)
    }, 5000)
    return () => clearInterval(interval)
  }, [])

  // Enhanced Calorie Calculator Functions
  const calculateBMR = useCallback((data: CalorieCalculatorData): number => {
    // Mifflin-St Jeor Equation (most accurate)
    if (data.gender === "male") {
      return 10 * data.weight + 6.25 * data.height - 5 * data.age + 5
    } else {
      return 10 * data.weight + 6.25 * data.height - 5 * data.age - 161
    }
  }, [])

  const calculateTDEE = useCallback((bmr: number, activityLevel: string): number => {
    const activityMultipliers = {
      sedentary: 1.2, // Little to no exercise
      light: 1.375, // Light exercise 1-3 days/week
      moderate: 1.55, // Moderate exercise 3-5 days/week
      active: 1.725, // Heavy exercise 6-7 days/week
      very_active: 1.9, // Very heavy exercise, physical job
    }
    return bmr * activityMultipliers[activityLevel as keyof typeof activityMultipliers]
  }, [])

  const calculateGoalCalories = useCallback(
    (tdee: number, goal: string, currentWeight: number, goalWeight?: number): number => {
      switch (goal) {
        case "lose":
          // Safe weight loss: 0.5-1kg per week = 500-1000 calorie deficit
          return Math.max(tdee - 750, 1200) // Never go below 1200 calories
        case "gain":
          // Safe weight gain: 0.5kg per week = 500 calorie surplus
          return tdee + 500
        case "maintain":
        default:
          return tdee
      }
    },
    [],
  )

  const calculateMacros = useCallback((calories: number, goal: string) => {
    let proteinPercentage: number, carbPercentage: number, fatPercentage: number

    switch (goal) {
      case "lose":
        // Higher protein for muscle preservation during weight loss
        proteinPercentage = 0.3
        fatPercentage = 0.25
        carbPercentage = 0.45
        break
      case "gain":
        // Balanced macros for muscle gain
        proteinPercentage = 0.25
        fatPercentage = 0.25
        carbPercentage = 0.5
        break
      case "maintain":
      default:
        // Balanced maintenance macros
        proteinPercentage = 0.25
        fatPercentage = 0.3
        carbPercentage = 0.45
        break
    }

    const proteinCalories = calories * proteinPercentage
    const carbCalories = calories * carbPercentage
    const fatCalories = calories * fatPercentage

    return {
      protein: {
        grams: Math.round(proteinCalories / 4),
        calories: Math.round(proteinCalories),
        percentage: Math.round(proteinPercentage * 100),
      },
      carbs: {
        grams: Math.round(carbCalories / 4),
        calories: Math.round(carbCalories),
        percentage: Math.round(carbPercentage * 100),
      },
      fat: {
        grams: Math.round(fatCalories / 9),
        calories: Math.round(fatCalories),
        percentage: Math.round(fatPercentage * 100),
      },
    }
  }, [])

  const calculateTimeline = useCallback((currentWeight: number, goalWeight: number, goal: string) => {
    const weightDifference = Math.abs(goalWeight - currentWeight)
    const safeWeeklyChange = 0.5 // kg per week
    const weeks = Math.ceil(weightDifference / safeWeeklyChange)
    const monthlyWeightChange = safeWeeklyChange * 4.33 // average weeks per month

    return { weeks, monthlyWeightChange }
  }, [])

  const calculateWaterIntake = useCallback((weight: number, activityLevel: string): number => {
    // Base water intake: 35ml per kg of body weight
    const baseWater = (weight * 35) / 1000 // Convert to liters

    // Add extra water based on activity level
    const activityMultipliers = {
      sedentary: 1,
      light: 1.1,
      moderate: 1.2,
      active: 1.3,
      very_active: 1.4,
    }

    return Math.round(baseWater * activityMultipliers[activityLevel as keyof typeof activityMultipliers] * 10) / 10
  }, [])

  const handleCalculateCalories = async () => {
    setIsCalculating(true)

    // Simulate calculation time for better UX
    await new Promise((resolve) => setTimeout(resolve, 1500))

    const bmr = calculateBMR(calculatorData)
    const tdee = calculateTDEE(bmr, calculatorData.activityLevel)
    const goalCalories = calculateGoalCalories(
      tdee,
      calculatorData.goal,
      calculatorData.weight,
      calculatorData.weightGoal,
    )
    const macros = calculateMacros(goalCalories, calculatorData.goal)
    const timeline = calculateTimeline(
      calculatorData.weight,
      calculatorData.weightGoal || calculatorData.weight,
      calculatorData.goal,
    )
    const waterIntake = calculateWaterIntake(calculatorData.weight, calculatorData.activityLevel)

    setCalculatorResults({
      bmr: Math.round(bmr),
      tdee: Math.round(tdee),
      goalCalories: Math.round(goalCalories),
      macros,
      timeline,
      waterIntake,
    })

    setIsCalculating(false)
  }

  // Enhanced food search
  const handleFoodSearch = useCallback(async (query: string) => {
    if (!query.trim()) {
      setSearchResults([])
      return
    }

    setIsSearching(true)
    await new Promise((resolve) => setTimeout(resolve, 500))

    const results = foodDatabase
      .filter(
        (food) =>
          food.name.toLowerCase().includes(query.toLowerCase()) ||
          food.brand?.toLowerCase().includes(query.toLowerCase()) ||
          food.category.toLowerCase().includes(query.toLowerCase()),
      )
      .slice(0, 10) // Limit to 10 results

    setSearchResults(results)
    setIsSearching(false)
  }, [])

  // Calorie tracking functions
  const addFoodToLog = (food: FoodItem, quantity = 1) => {
    const loggedFood: LoggedFood = {
      id: Date.now().toString(),
      food,
      quantity,
      meal: selectedMeal,
      timestamp: new Date(),
    }

    setDailyLog((prev) => ({
      ...prev,
      foods: [...prev.foods, loggedFood],
    }))
  }

  const removeFoodFromLog = (foodId: string) => {
    setDailyLog((prev) => ({
      ...prev,
      foods: prev.foods.filter((f) => f.id !== foodId),
    }))
  }

  const updateFoodQuantity = (foodId: string, newQuantity: number) => {
    setDailyLog((prev) => ({
      ...prev,
      foods: prev.foods.map((f) => (f.id === foodId ? { ...f, quantity: Math.max(0.1, newQuantity) } : f)),
    }))
  }

  const getTotalCalories = () => {
    return dailyLog.foods.reduce((total, food) => total + food.food.calories * food.quantity, 0)
  }

  const getTotalMacros = () => {
    return dailyLog.foods.reduce(
      (totals, food) => ({
        protein: totals.protein + food.food.protein * food.quantity,
        carbs: totals.carbs + food.food.carbs * food.quantity,
        fat: totals.fat + food.food.fat * food.quantity,
        fiber: totals.fiber + food.food.fiber * food.quantity,
      }),
      { protein: 0, carbs: 0, fat: 0, fiber: 0 },
    )
  }

  const getMealCalories = (meal: string) => {
    return dailyLog.foods
      .filter((food) => food.meal === meal)
      .reduce((total, food) => total + food.food.calories * food.quantity, 0)
  }

  // Newsletter signup
  const handleNewsletterSignup = async (e: React.FormEvent) => {
    e.preventDefault()
    setNewsletterStatus("loading")

    await new Promise((resolve) => setTimeout(resolve, 1500))

    if (newsletterEmail.includes("@")) {
      setNewsletterStatus("success")
      setNewsletterEmail("")
    } else {
      setNewsletterStatus("error")
    }

    setTimeout(() => setNewsletterStatus("idle"), 3000)
  }

  // Contact form submission
  const handleContactSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setContactStatus("loading")

    await new Promise((resolve) => setTimeout(resolve, 2000))

    if (contactForm.name && contactForm.email && contactForm.message) {
      setContactStatus("success")
      setContactForm({ name: "", email: "", message: "" })
    } else {
      setContactStatus("error")
    }

    setTimeout(() => setContactStatus("idle"), 3000)
  }

  // Auth form submission
  const handleAuthSubmit = async (e: React.FormEvent, type: "login" | "signup") => {
    e.preventDefault()
    await new Promise((resolve) => setTimeout(resolve, 1500))

    if (type === "login") {
      setIsLoginOpen(false)
    } else {
      setIsSignupOpen(false)
    }

    setAuthForm({ email: "", password: "", name: "" })
  }

  // Data arrays
  const features = [
    {
      icon: <Search className="w-8 h-8" />,
      title: "AI-Powered Food Search",
      description: "Advanced AI with barcode scanning, voice input, and photo recognition for instant nutrition data",
      premium: false,
      color: "from-blue-400 to-cyan-400",
    },
    {
      icon: <Target className="w-8 h-8" />,
      title: "Precision Tracking",
      description: "Track by grams, cups, pieces, or custom portions with visual portion guides and smart suggestions",
      premium: false,
      color: "from-green-400 to-emerald-400",
    },
    {
      icon: <BookOpen className="w-8 h-8" />,
      title: "Smart Food Diary",
      description:
        "Organize meals with photo logging, recipe import, meal planning, and nutritionist-approved templates",
      premium: false,
      color: "from-purple-400 to-pink-400",
    },
    {
      icon: <Brain className="w-8 h-8" />,
      title: "AI Nutrition Coach",
      description:
        "Personalized meal recommendations, timing optimization, and adaptive learning from your preferences",
      premium: true,
      color: "from-orange-400 to-red-400",
    },
    {
      icon: <Heart className="w-8 h-8" />,
      title: "Health Intelligence",
      description: "Track 30+ nutrients with personalized recommendations, deficiency alerts, and health insights",
      premium: true,
      color: "from-red-400 to-pink-400",
    },
    {
      icon: <AlertTriangle className="w-8 h-8" />,
      title: "Smart Alerts",
      description: "Real-time notifications for nutrient deficiencies, hydration reminders, and goal achievements",
      premium: true,
      color: "from-yellow-400 to-orange-400",
    },
    {
      icon: <Award className="w-8 h-8" />,
      title: "Gamification",
      description: "Streaks, achievements, challenges, leaderboards, and social features to stay motivated",
      premium: false,
      color: "from-indigo-400 to-purple-400",
    },
    {
      icon: <Watch className="w-8 h-8" />,
      title: "Universal Sync",
      description: "Seamless integration with 50+ fitness trackers, health apps, and smart devices",
      premium: true,
      color: "from-teal-400 to-blue-400",
    },
    {
      icon: <ShoppingCart className="w-8 h-8" />,
      title: "Smart Shopping",
      description: "AI-generated grocery lists with price comparison, store mapping, and seasonal recommendations",
      premium: true,
      color: "from-green-400 to-teal-400",
    },
    {
      icon: <Activity className="w-8 h-8" />,
      title: "Holistic Wellness",
      description: "Track water, exercise, sleep, mood, supplements, and biometrics in one comprehensive platform",
      premium: false,
      color: "from-cyan-400 to-blue-400",
    },
    {
      icon: <Smartphone className="w-8 h-8" />,
      title: "Offline Mode",
      description: "Full functionality without internet with automatic sync, conflict resolution, and data backup",
      premium: true,
      color: "from-purple-400 to-indigo-400",
    },
    {
      icon: <Globe className="w-8 h-8" />,
      title: "Global Database",
      description: "2M+ foods from 50+ countries with restaurant menus, local brands, and cultural cuisines",
      premium: false,
      color: "from-emerald-400 to-green-400",
    },
  ]

  const steps = [
    {
      number: "01",
      title: "Search & Discover",
      description: "Use our AI-powered search, barcode scanner, or voice input to find any food instantly",
      icon: <Search className="w-12 h-12" />,
      color: "from-blue-400 to-cyan-400",
    },
    {
      number: "02",
      title: "Log & Track",
      description: "Add foods with precise portions, take photos, and organize by meals effortlessly",
      icon: <BookOpen className="w-12 h-12" />,
      color: "from-green-400 to-emerald-400",
    },
    {
      number: "03",
      title: "Analyze & Improve",
      description: "Get insights, track progress, and receive personalized recommendations for better health",
      icon: <TrendingUp className="w-12 h-12" />,
      color: "from-purple-400 to-pink-400",
    },
  ]

  const pricingPlans = [
    {
      name: "Free",
      price: "$0",
      period: "forever",
      description: "Perfect for getting started with basic tracking",
      features: [
        "20 food searches per day",
        "Basic food diary",
        "Progress tracking",
        "Water & exercise logging",
        "Community support",
        "Basic charts",
      ],
      limitations: ["Limited search queries", "Basic analytics only", "No offline mode"],
      highlighted: false,
      cta: "Start Free",
      color: "from-gray-400 to-gray-600",
    },
    {
      name: "Pro",
      price: "$9.99",
      period: "per month",
      description: "For serious nutrition tracking and health optimization",
      features: [
        "Unlimited food logging",
        "Advanced nutrient tracking",
        "Wearable device sync",
        "Deficiency alerts",
        "Streak tracking & achievements",
        "Exercise & mood tracking",
        "Priority support",
        "Recipe import",
        "Meal planning",
      ],
      limitations: [],
      highlighted: true,
      cta: "Start Pro Trial",
      badge: "Most Popular",
      color: "from-green-400 to-emerald-400",
    },
    {
      name: "Premium",
      price: "$19.99",
      period: "per month",
      description: "Complete nutrition mastery with AI coaching",
      features: [
        "All Pro features",
        "AI nutrition coaching",
        "Grocery list generator",
        "Offline mode",
        "Advanced analytics & predictions",
        "Custom meal plans",
        "Supplement tracking",
        "API access",
        "White-label options",
        "1-on-1 nutritionist consultations",
      ],
      limitations: [],
      highlighted: false,
      cta: "Start Premium",
      color: "from-purple-400 to-pink-400",
    },
  ]

  const testimonials = [
    {
      name: "Sarah Johnson",
      role: "Fitness Coach & Nutritionist",
      content:
        "CalorieTrack has revolutionized how I help my clients. The AI-powered insights and comprehensive tracking make nutrition coaching so much more effective. My clients love the gamification features!",
      avatar: "/smiling-fit-woman.png",
      rating: 5,
      verified: true,
      results: "Helped 200+ clients achieve their goals",
      color: "from-pink-400 to-rose-400",
    },
    {
      name: "Mike Chen",
      role: "Personal Trainer & Former Athlete",
      content:
        "As someone who's tried every nutrition app, CalorieTrack stands out. The wearable integration is seamless, and the detailed macro tracking helps me optimize my performance and my clients' results.",
      avatar: "/professional-man-trainer.png",
      rating: 5,
      verified: true,
      results: "Lost 15lbs, gained 8lbs muscle",
      color: "from-blue-400 to-cyan-400",
    },
    {
      name: "Dr. Emily Rodriguez",
      role: "Registered Dietitian",
      content:
        "I recommend CalorieTrack to all my patients. The nutrient deficiency alerts and evidence-based recommendations align perfectly with clinical nutrition practices. It's like having a nutrition assistant.",
      avatar: "/woman-nutritionist-professional.png",
      rating: 5,
      verified: true,
      results: "Improved patient compliance by 85%",
      color: "from-green-400 to-emerald-400",
    },
    {
      name: "David Kim",
      role: "Software Engineer & Health Enthusiast",
      content:
        "The technical precision of CalorieTrack impressed me immediately. Barcode scanning, API integrations, offline mode - it's built by people who understand both nutrition and technology.",
      avatar: "/happy-successful-man.png",
      rating: 5,
      verified: true,
      results: "30lbs weight loss, maintained 2+ years",
      color: "from-purple-400 to-indigo-400",
    },
  ]

  const faqs = [
    {
      question: "How accurate is the calorie and nutrition data?",
      answer:
        "Our database contains verified nutrition information from USDA, FDA, and international food databases. We use AI to cross-reference multiple sources and provide accuracy ratings. Our data is 99.2% accurate for whole foods and 95.8% for packaged products, with regular updates and user verification.",
    },
    {
      question: "Can I use CalorieTrack offline?",
      answer:
        "Premium subscribers get full offline functionality. You can log meals, view previously searched foods, and access all features without internet. Data syncs automatically when you're back online, with intelligent conflict resolution for any overlapping entries.",
    },
    {
      question: "Which devices and apps integrate with CalorieTrack?",
      answer:
        "We integrate with 50+ devices including Fitbit, Apple Health, Google Fit, Garmin, Samsung Health, MyFitnessPal, Strava, Withings, and more. Our API also allows custom integrations for healthcare providers, researchers, and enterprise clients.",
    },
    {
      question: "Is there a limit to food tracking on the free plan?",
      answer:
        "Free users can search 20 foods per day and log unlimited meals from those searches. Pro and Premium users get unlimited searches, barcode scanning, voice input, photo recognition, and advanced analytics for comprehensive nutrition tracking.",
    },
    {
      question: "How does the AI nutrition coaching work?",
      answer:
        "Our AI analyzes your eating patterns, health goals, preferences, biometric data, and lifestyle factors to provide personalized meal suggestions, timing recommendations, and nutrition optimization tips. It learns from your feedback and adapts over time, becoming more accurate and helpful.",
    },
    {
      question: "Can I cancel my subscription anytime?",
      answer:
        "Yes, cancel anytime with one click in your account settings. You'll keep premium features until your billing period ends, then automatically switch to the free plan. No cancellation fees, and you can reactivate anytime with all your data intact.",
    },
    {
      question: "Is my health data secure and private?",
      answer:
        "Absolutely. We use bank-level AES-256 encryption, are HIPAA compliant, and never sell your data. You own your information and can export or delete it anytime. We're SOC 2 Type II certified and undergo regular third-party security audits.",
    },
    {
      question: "Do you offer family or team plans?",
      answer:
        "Yes! Family plans (up to 6 members) start at $24.99/month with shared grocery lists and family challenges. Team plans for gyms, clinics, and corporations include admin dashboards, bulk management, custom branding, and dedicated support. Contact us for enterprise pricing.",
    },
  ]

  const stats = [
    {
      number: animatedStats.users.toLocaleString() + "+",
      label: "Active Users",
      icon: <Users className="w-6 h-6" />,
      color: "from-blue-400 to-cyan-400",
    },
    {
      number: (animatedStats.foods / 1000000).toFixed(1) + "M+",
      label: "Foods in Database",
      icon: <Search className="w-6 h-6" />,
      color: "from-green-400 to-emerald-400",
    },
    {
      number: animatedStats.integrations + "+",
      label: "Device Integrations",
      icon: <Watch className="w-6 h-6" />,
      color: "from-purple-400 to-pink-400",
    },
    {
      number: animatedStats.accuracy.toFixed(1) + "%",
      label: "Data Accuracy",
      icon: <Shield className="w-6 h-6" />,
      color: "from-orange-400 to-red-400",
    },
  ]

  const activityLevels = [
    { value: "sedentary", label: "Sedentary", description: "Little to no exercise, desk job" },
    { value: "light", label: "Light Activity", description: "Light exercise 1-3 days/week" },
    { value: "moderate", label: "Moderate Activity", description: "Moderate exercise 3-5 days/week" },
    { value: "active", label: "Active", description: "Heavy exercise 6-7 days/week" },
    { value: "very_active", label: "Very Active", description: "Very heavy exercise, physical job" },
  ]

  const totalCalories = getTotalCalories()
  const totalMacros = getTotalMacros()
  const goalCalories = calculatorResults?.goalCalories || 2000
  const calorieProgress = (totalCalories / goalCalories) * 100

  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-900 to-black text-white font-sans overflow-x-hidden relative">
      {/* Animated Background Elements */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        <div className="absolute -top-40 -right-40 w-80 h-80 bg-gradient-to-r from-green-400/20 to-blue-400/20 rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute -bottom-40 -left-40 w-80 h-80 bg-gradient-to-r from-purple-400/20 to-pink-400/20 rounded-full blur-3xl animate-pulse delay-1000"></div>
        <div
          className="absolute w-4 h-4 bg-green-400/30 rounded-full blur-sm transition-all duration-300 ease-out"
          style={{
            left: mousePosition.x - 8,
            top: mousePosition.y - 8,
            transform: `translate(${Math.sin(Date.now() / 1000) * 20}px, ${Math.cos(Date.now() / 1000) * 20}px)`,
          }}
        ></div>
      </div>

      {/* Navigation */}
      <nav
        className={`fixed top-0 w-full z-50 transition-all duration-500 ${
          isScrolled
            ? "bg-gray-900/95 backdrop-blur-md shadow-lg border-b border-gray-800 shadow-green-400/10"
            : "bg-transparent"
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center">
              <Link
                href="/"
                className="text-xl sm:text-2xl font-bold text-white hover:scale-105 transition-all duration-300 group"
              >
                Calorie<span className="text-green-400 group-hover:text-green-300">Track</span>
                <Sparkles className="w-4 h-4 inline ml-1 text-green-400 animate-pulse" />
              </Link>
            </div>

            {/* Desktop Menu */}
            <div className="hidden lg:block">
              <div className="ml-10 flex items-baseline space-x-6 xl:space-x-8">
                {["Home", "Features", "Calculator", "Pricing", "Testimonials", "FAQ"].map((item, index) => (
                  <Link
                    key={item}
                    href={`#${item.toLowerCase().replace(" ", "-")}`}
                    className="text-gray-300 hover:text-green-400 px-2 xl:px-3 py-2 text-sm font-medium transition-all duration-300 hover:underline hover:decoration-green-400 hover:underline-offset-4 hover:scale-105 relative group"
                    style={{ animationDelay: `${index * 100}ms` }}
                  >
                    {item}
                    <span className="absolute inset-x-0 -bottom-1 h-0.5 bg-gradient-to-r from-green-400 to-blue-400 transform scale-x-0 group-hover:scale-x-100 transition-transform duration-300"></span>
                  </Link>
                ))}
              </div>
            </div>

            <div className="hidden md:flex items-center space-x-2 lg:space-x-4">
              <Dialog open={isLoginOpen} onOpenChange={setIsLoginOpen}>
                <DialogTrigger asChild>
                  <Button
                    variant="ghost"
                    className="text-gray-300 hover:text-green-400 hover:bg-green-400/10 transition-all duration-300 hover:scale-105 text-sm px-3 lg:px-4"
                  >
                    Login
                  </Button>
                </DialogTrigger>
                <DialogContent className="bg-gray-900 border-gray-700 backdrop-blur-md">
                  <DialogHeader>
                    <DialogTitle className="text-white flex items-center">
                      <Zap className="w-5 h-5 mr-2 text-green-400" />
                      Welcome Back
                    </DialogTitle>
                    <DialogDescription className="text-gray-400">
                      Sign in to your CalorieTrack account
                    </DialogDescription>
                  </DialogHeader>
                  <form onSubmit={(e) => handleAuthSubmit(e, "login")} className="space-y-4">
                    <Input
                      type="email"
                      placeholder="Email"
                      value={authForm.email}
                      onChange={(e) => setAuthForm({ ...authForm, email: e.target.value })}
                      className="bg-gray-800 border-gray-600 text-white focus:border-green-400 transition-colors duration-300"
                      required
                    />
                    <Input
                      type="password"
                      placeholder="Password"
                      value={authForm.password}
                      onChange={(e) => setAuthForm({ ...authForm, password: e.target.value })}
                      className="bg-gray-800 border-gray-600 text-white focus:border-green-400 transition-colors duration-300"
                      required
                    />
                    <Button
                      type="submit"
                      className="w-full bg-gradient-to-r from-green-400 to-emerald-500 hover:from-green-500 hover:to-emerald-600 text-black font-semibold transition-all duration-300 hover:scale-105 hover:shadow-lg hover:shadow-green-400/25"
                    >
                      Sign In
                    </Button>
                  </form>
                </DialogContent>
              </Dialog>

              <Dialog open={isSignupOpen} onOpenChange={setIsSignupOpen}>
                <DialogTrigger asChild>
                  <Button className="bg-gradient-to-r from-green-400 to-emerald-500 hover:from-green-500 hover:to-emerald-600 text-black font-semibold px-4 lg:px-6 py-2 rounded-lg shadow-lg hover:shadow-green-400/25 transition-all duration-300 hover:scale-105 text-sm">
                    Sign Up
                  </Button>
                </DialogTrigger>
                <DialogContent className="bg-gray-900 border-gray-700 backdrop-blur-md">
                  <DialogHeader>
                    <DialogTitle className="text-white flex items-center">
                      <Sparkles className="w-5 h-5 mr-2 text-green-400" />
                      Create Account
                    </DialogTitle>
                    <DialogDescription className="text-gray-400">Start your nutrition journey today</DialogDescription>
                  </DialogHeader>
                  <form onSubmit={(e) => handleAuthSubmit(e, "signup")} className="space-y-4">
                    <Input
                      type="text"
                      placeholder="Full Name"
                      value={authForm.name}
                      onChange={(e) => setAuthForm({ ...authForm, name: e.target.value })}
                      className="bg-gray-800 border-gray-600 text-white focus:border-green-400 transition-colors duration-300"
                      required
                    />
                    <Input
                      type="email"
                      placeholder="Email"
                      value={authForm.email}
                      onChange={(e) => setAuthForm({ ...authForm, email: e.target.value })}
                      className="bg-gray-800 border-gray-600 text-white focus:border-green-400 transition-colors duration-300"
                      required
                    />
                    <Input
                      type="password"
                      placeholder="Password"
                      value={authForm.password}
                      onChange={(e) => setAuthForm({ ...authForm, password: e.target.value })}
                      className="bg-gray-800 border-gray-600 text-white focus:border-green-400 transition-colors duration-300"
                      required
                    />
                    <Button
                      type="submit"
                      className="w-full bg-gradient-to-r from-green-400 to-emerald-500 hover:from-green-500 hover:to-emerald-600 text-black font-semibold transition-all duration-300 hover:scale-105 hover:shadow-lg hover:shadow-green-400/25"
                    >
                      Create Account
                    </Button>
                  </form>
                </DialogContent>
              </Dialog>

              {/* Calorie Tracker Button */}
              <Dialog open={isCalorieLogOpen} onOpenChange={setIsCalorieLogOpen}>
                <DialogTrigger asChild>
                  <Button
                    variant="outline"
                    className="border-green-400 text-green-400 hover:bg-green-400 hover:text-black transition-all duration-300 hover:scale-105 text-sm px-3 lg:px-4 bg-transparent"
                  >
                    <Plus className="w-4 h-4 mr-1 lg:mr-2" />
                    <span className="hidden sm:inline">Track Food</span>
                  </Button>
                </DialogTrigger>
                <DialogContent className="bg-gray-900 border-gray-700 backdrop-blur-md max-w-4xl max-h-[90vh] overflow-y-auto">
                  <DialogHeader>
                    <DialogTitle className="text-white flex items-center">
                      <Calendar className="w-5 h-5 mr-2 text-green-400" />
                      Daily Calorie Tracker
                    </DialogTitle>
                    <DialogDescription className="text-gray-400">
                      Track your daily food intake and monitor your nutrition goals
                    </DialogDescription>
                  </DialogHeader>

                  {/* Daily Summary */}
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
                    <Card className="bg-gray-800 border-gray-700">
                      <CardContent className="p-4">
                        <div className="text-center">
                          <div className="text-2xl font-bold text-green-400">{Math.round(totalCalories)}</div>
                          <div className="text-sm text-gray-400">Calories Consumed</div>
                          <Progress value={Math.min(calorieProgress, 100)} className="mt-2" />
                          <div className="text-xs text-gray-500 mt-1">
                            {Math.round(calorieProgress)}% of {goalCalories} goal
                          </div>
                        </div>
                      </CardContent>
                    </Card>

                    <Card className="bg-gray-800 border-gray-700">
                      <CardContent className="p-4">
                        <div className="space-y-2">
                          <div className="flex justify-between">
                            <span className="text-blue-400 text-sm">Protein</span>
                            <span className="text-white font-semibold">{Math.round(totalMacros.protein)}g</span>
                          </div>
                          <div className="flex justify-between">
                            <span className="text-yellow-400 text-sm">Carbs</span>
                            <span className="text-white font-semibold">{Math.round(totalMacros.carbs)}g</span>
                          </div>
                          <div className="flex justify-between">
                            <span className="text-red-400 text-sm">Fat</span>
                            <span className="text-white font-semibold">{Math.round(totalMacros.fat)}g</span>
                          </div>
                          <div className="flex justify-between">
                            <span className="text-green-400 text-sm">Fiber</span>
                            <span className="text-white font-semibold">{Math.round(totalMacros.fiber)}g</span>
                          </div>
                        </div>
                      </CardContent>
                    </Card>

                    <Card className="bg-gray-800 border-gray-700">
                      <CardContent className="p-4">
                        <div className="text-center">
                          <div className="text-2xl font-bold text-blue-400">{dailyLog.water}L</div>
                          <div className="text-sm text-gray-400">Water Intake</div>
                          <div className="flex justify-center space-x-2 mt-2">
                            <Button
                              size="sm"
                              variant="outline"
                              onClick={() =>
                                setDailyLog((prev) => ({ ...prev, water: Math.max(0, prev.water - 0.25) }))
                              }
                              className="border-blue-400 text-blue-400 hover:bg-blue-400 hover:text-black"
                            >
                              <Minus className="w-3 h-3" />
                            </Button>
                            <Button
                              size="sm"
                              variant="outline"
                              onClick={() => setDailyLog((prev) => ({ ...prev, water: prev.water + 0.25 }))}
                              className="border-blue-400 text-blue-400 hover:bg-blue-400 hover:text-black"
                            >
                              <Plus className="w-3 h-3" />
                            </Button>
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  </div>

                  {/* Food Search */}
                  <div className="mb-6">
                    <div className="flex flex-col sm:flex-row gap-4 mb-4">
                      <div className="relative flex-1">
                        <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
                        <Input
                          type="text"
                          placeholder="Search for food items..."
                          value={searchQuery}
                          onChange={(e) => {
                            setSearchQuery(e.target.value)
                            handleFoodSearch(e.target.value)
                          }}
                          className="pl-10 bg-gray-800 border-gray-600 text-white focus:border-green-400"
                        />
                      </div>
                      <Select value={selectedMeal} onValueChange={(value: any) => setSelectedMeal(value)}>
                        <SelectTrigger className="w-full sm:w-40 bg-gray-800 border-gray-600 text-white">
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent className="bg-gray-800 border-gray-600">
                          <SelectItem value="breakfast">Breakfast</SelectItem>
                          <SelectItem value="lunch">Lunch</SelectItem>
                          <SelectItem value="dinner">Dinner</SelectItem>
                          <SelectItem value="snack">Snack</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>

                    {/* Search Results */}
                    {isSearching && (
                      <div className="text-center py-4">
                        <div className="animate-spin rounded-full h-6 w-6 border-b-2 border-green-400 mx-auto mb-2"></div>
                        <p className="text-gray-400 text-sm">Searching...</p>
                      </div>
                    )}

                    {searchResults.length > 0 && !isSearching && (
                      <div className="space-y-2 max-h-60 overflow-y-auto">
                        {searchResults.map((food) => (
                          <div
                            key={food.id}
                            className="flex items-center justify-between p-3 bg-gray-800 rounded-lg hover:bg-gray-750 transition-colors duration-200"
                          >
                            <div className="flex-1">
                              <div className="flex items-center space-x-2">
                                <h4 className="font-medium text-white">{food.name}</h4>
                                {food.verified && <Check className="w-4 h-4 text-green-400" />}
                                {food.brand && (
                                  <Badge variant="outline" className="text-xs">
                                    {food.brand}
                                  </Badge>
                                )}
                              </div>
                              <p className="text-sm text-gray-400">
                                {food.servingSize} • {food.calories} cal
                              </p>
                              <div className="flex space-x-4 text-xs text-gray-500">
                                <span>P: {food.protein}g</span>
                                <span>C: {food.carbs}g</span>
                                <span>F: {food.fat}g</span>
                              </div>
                            </div>
                            <Button
                              size="sm"
                              onClick={() => addFoodToLog(food)}
                              className="bg-green-400 hover:bg-green-500 text-black"
                            >
                              <Plus className="w-4 h-4" />
                            </Button>
                          </div>
                        ))}
                      </div>
                    )}
                  </div>

                  {/* Meal Breakdown */}
                  <div className="space-y-4">
                    {["breakfast", "lunch", "dinner", "snack"].map((meal) => (
                      <Card key={meal} className="bg-gray-800 border-gray-700">
                        <CardHeader className="pb-3">
                          <div className="flex justify-between items-center">
                            <CardTitle className="text-lg capitalize text-white">{meal}</CardTitle>
                            <div className="text-sm text-gray-400">{Math.round(getMealCalories(meal))} calories</div>
                          </div>
                        </CardHeader>
                        <CardContent>
                          {dailyLog.foods.filter((f) => f.meal === meal).length === 0 ? (
                            <p className="text-gray-500 text-sm">No foods logged for {meal}</p>
                          ) : (
                            <div className="space-y-2">
                              {dailyLog.foods
                                .filter((f) => f.meal === meal)
                                .map((loggedFood) => (
                                  <div
                                    key={loggedFood.id}
                                    className="flex items-center justify-between p-2 bg-gray-900 rounded"
                                  >
                                    <div className="flex-1">
                                      <div className="font-medium text-white text-sm">{loggedFood.food.name}</div>
                                      <div className="text-xs text-gray-400">
                                        {Math.round(loggedFood.food.calories * loggedFood.quantity)} cal •{" "}
                                        {loggedFood.quantity}x serving
                                      </div>
                                    </div>
                                    <div className="flex items-center space-x-2">
                                      <Button
                                        size="sm"
                                        variant="ghost"
                                        onClick={() => updateFoodQuantity(loggedFood.id, loggedFood.quantity - 0.5)}
                                        className="h-6 w-6 p-0 text-gray-400 hover:text-white"
                                      >
                                        <Minus className="w-3 h-3" />
                                      </Button>
                                      <span className="text-sm text-white w-8 text-center">{loggedFood.quantity}</span>
                                      <Button
                                        size="sm"
                                        variant="ghost"
                                        onClick={() => updateFoodQuantity(loggedFood.id, loggedFood.quantity + 0.5)}
                                        className="h-6 w-6 p-0 text-gray-400 hover:text-white"
                                      >
                                        <Plus className="w-3 h-3" />
                                      </Button>
                                      <Button
                                        size="sm"
                                        variant="ghost"
                                        onClick={() => removeFoodFromLog(loggedFood.id)}
                                        className="h-6 w-6 p-0 text-red-400 hover:text-red-300"
                                      >
                                        <Trash2 className="w-3 h-3" />
                                      </Button>
                                    </div>
                                  </div>
                                ))}
                            </div>
                          )}
                        </CardContent>
                      </Card>
                    ))}
                  </div>

                  {/* Notes */}
                  <div className="mt-6">
                    <Label className="text-white font-medium mb-2 block">Daily Notes</Label>
                    <Textarea
                      placeholder="Add notes about your day, how you felt, etc..."
                      value={dailyLog.notes}
                      onChange={(e) => setDailyLog((prev) => ({ ...prev, notes: e.target.value }))}
                      className="bg-gray-800 border-gray-600 text-white focus:border-green-400"
                    />
                  </div>
                </DialogContent>
              </Dialog>
            </div>

            {/* Mobile menu button */}
            <div className="md:hidden">
              <button
                onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                className="text-gray-300 hover:text-white p-2 transition-all duration-300 hover:scale-110"
              >
                {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
              </button>
            </div>
          </div>
        </div>

        {/* Mobile Menu */}
        {isMobileMenuOpen && (
          <div className="md:hidden bg-gray-900/95 backdrop-blur-md border-t border-gray-800 animate-in slide-in-from-top duration-300">
            <div className="px-2 pt-2 pb-3 space-y-1">
              {["Home", "Features", "Calculator", "Pricing", "Testimonials", "FAQ"].map((item, index) => (
                <Link
                  key={item}
                  href={`#${item.toLowerCase().replace(" ", "-")}`}
                  className="text-gray-300 hover:text-green-400 block px-3 py-2 text-base font-medium transition-all duration-300 hover:bg-green-400/10 rounded-lg"
                  onClick={() => setIsMobileMenuOpen(false)}
                  style={{ animationDelay: `${index * 50}ms` }}
                >
                  {item}
                </Link>
              ))}
              <div className="flex flex-col space-y-2 px-3 pt-4">
                <Button
                  variant="ghost"
                  className="text-gray-300 hover:text-green-400 justify-start hover:bg-green-400/10 transition-all duration-300"
                  onClick={() => {
                    setIsLoginOpen(true)
                    setIsMobileMenuOpen(false)
                  }}
                >
                  Login
                </Button>
                <Button
                  className="bg-gradient-to-r from-green-400 to-emerald-500 hover:from-green-500 hover:to-emerald-600 text-black justify-start transition-all duration-300"
                  onClick={() => {
                    setIsSignupOpen(true)
                    setIsMobileMenuOpen(false)
                  }}
                >
                  Sign Up
                </Button>
                <Button
                  variant="outline"
                  className="border-green-400 text-green-400 hover:bg-green-400 hover:text-black justify-start transition-all duration-300 bg-transparent"
                  onClick={() => {
                    setIsCalorieLogOpen(true)
                    setIsMobileMenuOpen(false)
                  }}
                >
                  <Plus className="w-4 h-4 mr-2" />
                  Track Food
                </Button>
              </div>
            </div>
          </div>
        )}
      </nav>

      {/* Hero Section */}
      <section
        id="home"
        ref={heroRef}
        className="relative min-h-screen flex items-center justify-center bg-gradient-to-br from-gray-900 via-gray-800 to-black overflow-hidden pt-16"
      >
        <div className="absolute inset-0 bg-[url('/fitness-texture-dark.png')] opacity-5"></div>
        <div className="absolute inset-0 bg-gradient-to-r from-green-400/5 to-orange-400/5 animate-pulse"></div>

        {/* Floating Elements */}
        <div className="absolute top-20 left-4 lg:left-10 w-16 lg:w-20 h-16 lg:h-20 bg-gradient-to-r from-green-400/20 to-blue-400/20 rounded-full blur-xl animate-bounce delay-1000"></div>
        <div className="absolute bottom-20 right-4 lg:right-10 w-12 lg:w-16 h-12 lg:h-16 bg-gradient-to-r from-purple-400/20 to-pink-400/20 rounded-full blur-xl animate-bounce delay-2000"></div>

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-20">
          <div className="grid lg:grid-cols-2 gap-8 lg:gap-12 items-center">
            <div className="text-center lg:text-left" data-animate id="hero-content">
              <div className="inline-flex items-center px-3 lg:px-4 py-2 bg-gradient-to-r from-green-400/10 to-blue-400/10 border border-green-400/20 rounded-full mb-4 lg:mb-6 backdrop-blur-sm hover:scale-105 transition-transform duration-300">
                <Zap className="w-3 lg:w-4 h-3 lg:h-4 text-green-400 mr-2 animate-pulse" />
                <span className="text-green-400 text-xs lg:text-sm font-medium">AI-Powered Nutrition Tracking</span>
                <Sparkles className="w-3 lg:w-4 h-3 lg:h-4 text-blue-400 ml-2 animate-pulse delay-500" />
              </div>

              <h1 className="text-4xl sm:text-5xl lg:text-6xl xl:text-7xl font-bold mb-4 lg:mb-6 leading-tight">
                Track Your{" "}
                <span className="bg-gradient-to-r from-green-400 to-emerald-400 bg-clip-text text-transparent animate-pulse">
                  Calories
                </span>
                ,<br />
                Reach Your{" "}
                <span className="bg-gradient-to-r from-orange-400 to-red-400 bg-clip-text text-transparent">Goals</span>
              </h1>

              <p className="text-lg sm:text-xl lg:text-2xl text-gray-300 mb-6 lg:mb-8 leading-relaxed">
                Instant calorie and macro information for any food. Stay consistent and hit your nutrition targets with
                AI-powered insights and personalized coaching.
              </p>

              <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start mb-6 lg:mb-8">
                <Button
                  className="bg-gradient-to-r from-green-400 to-emerald-500 hover:from-green-500 hover:to-emerald-600 text-black font-semibold px-6 lg:px-8 py-3 lg:py-4 text-base lg:text-lg rounded-lg shadow-lg hover:shadow-green-400/50 transition-all duration-300 transform hover:scale-105 group"
                  onClick={() => setIsSignupOpen(true)}
                >
                  Start for Free
                  <ArrowRight className="w-4 lg:w-5 h-4 lg:h-5 ml-2 group-hover:translate-x-1 transition-transform duration-300" />
                </Button>

                <Dialog open={isDemoOpen} onOpenChange={setIsDemoOpen}>
                  <DialogTrigger asChild>
                    <Button
                      variant="outline"
                      className="border-green-400 text-green-400 hover:bg-green-400 hover:text-black font-semibold px-6 lg:px-8 py-3 lg:py-4 text-base lg:text-lg rounded-lg transition-all duration-300 transform hover:scale-105 bg-transparent backdrop-blur-sm group"
                    >
                      <Play className="w-4 lg:w-5 h-4 lg:h-5 mr-2 group-hover:scale-110 transition-transform duration-300" />
                      Watch Demo
                    </Button>
                  </DialogTrigger>
                  <DialogContent className="bg-gray-900 border-gray-700 max-w-4xl backdrop-blur-md">
                    <DialogHeader>
                      <DialogTitle className="text-white flex items-center">
                        <Play className="w-5 h-5 mr-2 text-green-400" />
                        CalorieTrack Demo
                      </DialogTitle>
                      <DialogDescription className="text-gray-400">
                        See how easy it is to track your nutrition
                      </DialogDescription>
                    </DialogHeader>
                    <div className="aspect-video bg-gradient-to-br from-gray-800 to-gray-900 rounded-lg flex items-center justify-center relative overflow-hidden">
                      <div className="absolute inset-0 bg-gradient-to-r from-green-400/10 to-blue-400/10 animate-pulse"></div>
                      <div className="text-center z-10">
                        <div className="w-12 lg:w-16 h-12 lg:h-16 bg-gradient-to-r from-green-400 to-blue-400 rounded-full flex items-center justify-center mx-auto mb-4 animate-pulse">
                          <Play className="w-6 lg:w-8 h-6 lg:h-8 text-black" />
                        </div>
                        <p className="text-gray-300 text-base lg:text-lg">Interactive demo coming soon!</p>
                        <p className="text-gray-400 text-sm mt-2">Experience the future of nutrition tracking</p>
                      </div>
                    </div>
                  </DialogContent>
                </Dialog>
              </div>

              {/* Animated Stats */}
              <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 lg:gap-4" data-animate id="stats">
                {stats.map((stat, index) => (
                  <div
                    key={index}
                    className="text-center group hover:scale-105 transition-transform duration-300"
                    style={{ animationDelay: `${index * 200}ms` }}
                  >
                    <div
                      className={`flex items-center justify-center mb-2 w-10 lg:w-12 h-10 lg:h-12 mx-auto rounded-full bg-gradient-to-r ${stat.color} p-2 group-hover:shadow-lg transition-all duration-300`}
                    >
                      <div className="text-black">{stat.icon}</div>
                    </div>
                    <div className="text-xl lg:text-2xl font-bold text-white group-hover:text-green-400 transition-colors duration-300">
                      {stat.number}
                    </div>
                    <div className="text-xs lg:text-sm text-gray-400">{stat.label}</div>
                  </div>
                ))}
              </div>
            </div>

            <div className="relative mt-8 lg:mt-0" data-animate id="hero-image">
              <div className="relative z-10 group">
                <Image
                  src="/meal-logging.png"
                  alt="CalorieTrack app interface"
                  width={500}
                  height={600}
                  className="rounded-2xl shadow-2xl group-hover:scale-105 transition-transform duration-500 w-full max-w-md lg:max-w-none mx-auto"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent rounded-2xl"></div>
              </div>
              <div className="absolute -inset-4 bg-gradient-to-r from-green-400 to-orange-400 rounded-2xl blur-2xl opacity-20 animate-pulse group-hover:opacity-30 transition-opacity duration-500"></div>

              {/* Floating UI Elements */}
              <div className="absolute -top-2 lg:-top-4 -right-2 lg:-right-4 bg-gradient-to-r from-green-400 to-emerald-500 text-black px-2 lg:px-3 py-1 rounded-full text-xs lg:text-sm font-semibold animate-bounce delay-1000">
                95 cal
              </div>
              <div className="absolute -bottom-2 lg:-bottom-4 -left-2 lg:-left-4 bg-gradient-to-r from-blue-400 to-cyan-500 text-black px-2 lg:px-3 py-1 rounded-full text-xs lg:text-sm font-semibold animate-bounce delay-2000">
                25g protein
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Interactive Food Search Demo */}
      <section className="py-12 lg:py-20 bg-gradient-to-b from-gray-800/50 to-gray-900/50 backdrop-blur-sm">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8" data-animate id="food-search">
          <div className="text-center mb-8 lg:mb-12">
            <h2 className="text-2xl lg:text-3xl xl:text-4xl font-bold mb-4">
              Try Our{" "}
              <span className="bg-gradient-to-r from-green-400 to-blue-400 bg-clip-text text-transparent">
                Food Search
              </span>
            </h2>
            <p className="text-gray-300 text-base lg:text-lg">Search any food and see instant nutrition information</p>
          </div>

          <Card className="bg-gray-900/50 backdrop-blur-sm rounded-2xl border border-gray-700 hover:border-green-400/50 transition-all duration-500 hover:shadow-lg hover:shadow-green-400/10">
            <CardContent className="p-4 lg:p-8">
              <div className="relative mb-6">
                <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 lg:w-5 h-4 lg:h-5" />
                <Input
                  type="text"
                  placeholder="Try searching for 'apple', 'chicken breast', 'salmon', or 'avocado'..."
                  value={searchQuery}
                  onChange={(e) => {
                    setSearchQuery(e.target.value)
                    handleFoodSearch(e.target.value)
                  }}
                  className="pl-10 lg:pl-12 pr-4 py-3 lg:py-4 text-base lg:text-lg bg-gray-800 border-gray-600 text-white rounded-lg focus:border-green-400 transition-all duration-300 hover:shadow-lg hover:shadow-green-400/10"
                />
                {isSearching && (
                  <div className="absolute right-4 top-1/2 transform -translate-y-1/2">
                    <div className="animate-spin rounded-full h-4 lg:h-5 w-4 lg:w-5 border-b-2 border-green-400"></div>
                  </div>
                )}
              </div>

              {isSearching && (
                <div className="text-center py-8">
                  <div className="animate-spin rounded-full h-6 lg:h-8 w-6 lg:w-8 border-b-2 border-green-400 mx-auto mb-4"></div>
                  <p className="text-gray-400">Searching our database of 2M+ foods...</p>
                </div>
              )}

              {searchResults.length > 0 && !isSearching && (
                <div className="space-y-3">
                  {searchResults.map((food, index) => (
                    <div
                      key={food.id}
                      className="flex flex-col sm:flex-row sm:items-center justify-between p-3 lg:p-4 bg-gradient-to-r from-gray-800 to-gray-800/50 rounded-lg hover:from-gray-750 hover:to-gray-750/50 transition-all duration-300 hover:scale-105 hover:shadow-lg group"
                      style={{ animationDelay: `${index * 100}ms` }}
                    >
                      <div className="flex items-center mb-3 sm:mb-0">
                        <div className="w-10 lg:w-12 h-10 lg:h-12 bg-gradient-to-r from-green-400 to-blue-400 rounded-full flex items-center justify-center mr-3 lg:mr-4 group-hover:scale-110 transition-transform duration-300 flex-shrink-0">
                          <Apple className="w-5 lg:w-6 h-5 lg:h-6 text-black" />
                        </div>
                        <div>
                          <div className="flex items-center space-x-2 mb-1">
                            <h3 className="font-semibold text-white group-hover:text-green-400 transition-colors duration-300 text-sm lg:text-base">
                              {food.name}
                            </h3>
                            {food.verified && <Check className="w-3 lg:w-4 h-3 lg:h-4 text-green-400" />}
                            {food.brand && (
                              <Badge variant="outline" className="text-xs border-gray-600 text-gray-400">
                                {food.brand}
                              </Badge>
                            )}
                          </div>
                          <p className="text-xs lg:text-sm text-gray-400">{food.servingSize}</p>
                        </div>
                      </div>
                      <div className="grid grid-cols-3 sm:grid-cols-6 gap-2 lg:gap-4 text-center">
                        <div>
                          <div className="text-green-400 font-bold text-sm lg:text-lg">{food.calories}</div>
                          <div className="text-xs text-gray-400">Cal</div>
                        </div>
                        <div>
                          <div className="text-blue-400 font-bold text-sm lg:text-lg">{food.protein}g</div>
                          <div className="text-xs text-gray-400">Protein</div>
                        </div>
                        <div>
                          <div className="text-yellow-400 font-bold text-sm lg:text-lg">{food.carbs}g</div>
                          <div className="text-xs text-gray-400">Carbs</div>
                        </div>
                        <div>
                          <div className="text-red-400 font-bold text-sm lg:text-lg">{food.fat}g</div>
                          <div className="text-xs text-gray-400">Fat</div>
                        </div>
                        <div>
                          <div className="text-purple-400 font-bold text-sm lg:text-lg">{food.fiber}g</div>
                          <div className="text-xs text-gray-400">Fiber</div>
                        </div>
                        <div>
                          <div className="text-pink-400 font-bold text-sm lg:text-lg">{food.sugar}g</div>
                          <div className="text-xs text-gray-400">Sugar</div>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              )}

              {searchQuery && searchResults.length === 0 && !isSearching && (
                <div className="text-center py-8">
                  <div className="w-12 lg:w-16 h-12 lg:h-16 bg-gray-800 rounded-full flex items-center justify-center mx-auto mb-4">
                    <Search className="w-6 lg:w-8 h-6 lg:h-8 text-gray-400" />
                  </div>
                  <p className="text-gray-400">No results found. Try a different search term.</p>
                  <p className="text-gray-500 text-sm mt-2">Our AI is constantly learning new foods!</p>
                </div>
              )}
            </CardContent>
          </Card>
        </div>
      </section>

      {/* Enhanced Calorie Calculator */}
      <section id="calculator" className="py-12 lg:py-20 bg-gradient-to-b from-gray-900 to-black" data-animate>
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-8 lg:mb-12">
            <h2 className="text-2xl lg:text-3xl xl:text-4xl font-bold mb-4">
              <Calculator className="w-6 lg:w-8 h-6 lg:h-8 inline mr-3 text-green-400" />
              Advanced{" "}
              <span className="bg-gradient-to-r from-green-400 to-blue-400 bg-clip-text text-transparent">
                Calorie Calculator
              </span>
            </h2>
            <p className="text-gray-300 text-base lg:text-lg">Get your personalized daily calorie and macro targets</p>
            <p className="text-gray-400 text-sm mt-2">Based on the scientifically-proven Mifflin-St Jeor equation</p>
          </div>

          <Card className="bg-gradient-to-br from-gray-800/50 to-gray-900/50 border-gray-700 backdrop-blur-sm hover:shadow-lg hover:shadow-green-400/10 transition-all duration-500">
            <CardContent className="p-4 lg:p-8">
              <div className="grid lg:grid-cols-2 gap-6 lg:gap-8">
                {/* Calculator Inputs */}
                <div className="space-y-4 lg:space-y-6">
                  <h3 className="text-xl lg:text-2xl font-bold text-white mb-4 lg:mb-6 flex items-center">
                    <Flame className="w-5 lg:w-6 h-5 lg:h-6 mr-2 text-orange-400" />
                    Your Information
                  </h3>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <Label className="text-white font-medium mb-3 block text-sm lg:text-base">Age</Label>
                      <Input
                        type="number"
                        value={calculatorData.age}
                        onChange={(e) =>
                          setCalculatorData({ ...calculatorData, age: Number.parseInt(e.target.value) || 0 })
                        }
                        className="bg-gray-800 border-gray-600 text-white focus:border-green-400 transition-colors duration-300"
                        min="15"
                        max="100"
                      />
                    </div>
                    <div>
                      <Label className="text-white font-medium mb-3 block text-sm lg:text-base">Gender</Label>
                      <Select
                        value={calculatorData.gender}
                        onValueChange={(value: "male" | "female") =>
                          setCalculatorData({ ...calculatorData, gender: value })
                        }
                      >
                        <SelectTrigger className="bg-gray-800 border-gray-600 text-white focus:border-green-400">
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent className="bg-gray-800 border-gray-600">
                          <SelectItem value="male">Male</SelectItem>
                          <SelectItem value="female">Female</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <Label className="text-white font-medium mb-3 block text-sm lg:text-base">Height (cm)</Label>
                      <Input
                        type="number"
                        value={calculatorData.height}
                        onChange={(e) =>
                          setCalculatorData({ ...calculatorData, height: Number.parseInt(e.target.value) || 0 })
                        }
                        className="bg-gray-800 border-gray-600 text-white focus:border-green-400 transition-colors duration-300"
                        min="120"
                        max="250"
                      />
                    </div>
                    <div>
                      <Label className="text-white font-medium mb-3 block text-sm lg:text-base">Weight (kg)</Label>
                      <Input
                        type="number"
                        value={calculatorData.weight}
                        onChange={(e) =>
                          setCalculatorData({ ...calculatorData, weight: Number.parseInt(e.target.value) || 0 })
                        }
                        className="bg-gray-800 border-gray-600 text-white focus:border-green-400 transition-colors duration-300"
                        min="30"
                        max="300"
                      />
                    </div>
                  </div>

                  <div>
                    <Label className="text-white font-medium mb-3 block text-sm lg:text-base">Activity Level</Label>
                    <RadioGroup
                      value={calculatorData.activityLevel}
                      onValueChange={(value) => setCalculatorData({ ...calculatorData, activityLevel: value as any })}
                      className="space-y-3"
                    >
                      {activityLevels.map((level) => (
                        <div
                          key={level.value}
                          className="flex items-center space-x-3 p-3 rounded-lg bg-gray-800/50 hover:bg-gray-800 transition-colors duration-300"
                        >
                          <RadioGroupItem
                            value={level.value}
                            id={level.value}
                            className="border-green-400 text-green-400"
                          />
                          <Label htmlFor={level.value} className="flex-1 cursor-pointer">
                            <div className="font-medium text-white text-sm lg:text-base">{level.label}</div>
                            <div className="text-xs lg:text-sm text-gray-400">{level.description}</div>
                          </Label>
                        </div>
                      ))}
                    </RadioGroup>
                  </div>

                  <div>
                    <Label className="text-white font-medium mb-3 block text-sm lg:text-base">Goal</Label>
                    <RadioGroup
                      value={calculatorData.goal}
                      onValueChange={(value) => setCalculatorData({ ...calculatorData, goal: value as any })}
                      className="grid grid-cols-1 sm:grid-cols-3 gap-4"
                    >
                      <div className="flex items-center space-x-2 p-3 lg:p-4 rounded-lg bg-gray-800/50 hover:bg-gray-800 transition-colors duration-300">
                        <RadioGroupItem value="lose" id="lose" className="border-red-400 text-red-400" />
                        <Label htmlFor="lose" className="cursor-pointer">
                          <div className="font-medium text-white flex items-center text-sm lg:text-base">
                            <TrendingDown className="w-3 lg:w-4 h-3 lg:h-4 mr-1 text-red-400" />
                            Lose Weight
                          </div>
                        </Label>
                      </div>
                      <div className="flex items-center space-x-2 p-3 lg:p-4 rounded-lg bg-gray-800/50 hover:bg-gray-800 transition-colors duration-300">
                        <RadioGroupItem value="maintain" id="maintain" className="border-green-400 text-green-400" />
                        <Label htmlFor="maintain" className="cursor-pointer">
                          <div className="font-medium text-white flex items-center text-sm lg:text-base">
                            <Target className="w-3 lg:w-4 h-3 lg:h-4 mr-1 text-green-400" />
                            Maintain
                          </div>
                        </Label>
                      </div>
                      <div className="flex items-center space-x-2 p-3 lg:p-4 rounded-lg bg-gray-800/50 hover:bg-gray-800 transition-colors duration-300">
                        <RadioGroupItem value="gain" id="gain" className="border-blue-400 text-blue-400" />
                        <Label htmlFor="gain" className="cursor-pointer">
                          <div className="font-medium text-white flex items-center text-sm lg:text-base">
                            <TrendingUp className="w-3 lg:w-4 h-3 lg:h-4 mr-1 text-blue-400" />
                            Gain Weight
                          </div>
                        </Label>
                      </div>
                    </RadioGroup>
                  </div>

                  {calculatorData.goal !== "maintain" && (
                    <div>
                      <Label className="text-white font-medium mb-3 block text-sm lg:text-base">
                        Target Weight (kg)
                      </Label>
                      <Input
                        type="number"
                        value={calculatorData.weightGoal}
                        onChange={(e) =>
                          setCalculatorData({ ...calculatorData, weightGoal: Number.parseInt(e.target.value) || 0 })
                        }
                        className="bg-gray-800 border-gray-600 text-white focus:border-green-400 transition-colors duration-300"
                        min="30"
                        max="300"
                      />
                    </div>
                  )}

                  <div>
                    <Label className="text-white font-medium mb-3 block text-sm lg:text-base">
                      Body Fat % (Optional)
                    </Label>
                    <Input
                      type="number"
                      value={calculatorData.bodyFat}
                      onChange={(e) =>
                        setCalculatorData({ ...calculatorData, bodyFat: Number.parseInt(e.target.value) || 0 })
                      }
                      className="bg-gray-800 border-gray-600 text-white focus:border-green-400 transition-colors duration-300"
                      min="5"
                      max="50"
                      placeholder="15"
                    />
                    <p className="text-xs text-gray-500 mt-1">For more accurate lean body mass calculations</p>
                  </div>

                  <Button
                    onClick={handleCalculateCalories}
                    disabled={isCalculating}
                    className="w-full bg-gradient-to-r from-green-400 to-blue-500 hover:from-green-500 hover:to-blue-600 text-black font-semibold py-3 lg:py-4 text-base lg:text-lg transition-all duration-300 hover:scale-105 hover:shadow-lg hover:shadow-green-400/25"
                  >
                    {isCalculating ? (
                      <div className="flex items-center justify-center">
                        <div className="animate-spin rounded-full h-4 lg:h-5 w-4 lg:w-5 border-b-2 border-black mr-2"></div>
                        Calculating...
                      </div>
                    ) : (
                      <>
                        <Calculator className="w-4 lg:w-5 h-4 lg:h-5 mr-2" />
                        Calculate My Calories
                      </>
                    )}
                  </Button>
                </div>

                {/* Results */}
                <div className="bg-gradient-to-br from-gray-900 to-black rounded-lg p-4 lg:p-6 border border-gray-700">
                  <h3 className="text-xl lg:text-2xl font-bold text-white mb-4 lg:mb-6 flex items-center">
                    <BarChart3 className="w-5 lg:w-6 h-5 lg:h-6 mr-2 text-green-400" />
                    Your Results
                  </h3>

                  {calculatorResults ? (
                    <div className="space-y-4 lg:space-y-6">
                      {/* Main Metrics */}
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <div className="bg-gradient-to-r from-blue-400/10 to-cyan-400/10 p-3 lg:p-4 rounded-lg border border-blue-400/20">
                          <div className="text-blue-400 text-xs lg:text-sm font-medium mb-1">
                            BMR (Base Metabolic Rate)
                          </div>
                          <div className="text-xl lg:text-2xl font-bold text-white">{calculatorResults.bmr}</div>
                          <div className="text-xs text-gray-400">calories/day at rest</div>
                        </div>
                        <div className="bg-gradient-to-r from-green-400/10 to-emerald-400/10 p-3 lg:p-4 rounded-lg border border-green-400/20">
                          <div className="text-green-400 text-xs lg:text-sm font-medium mb-1">
                            TDEE (Total Daily Energy)
                          </div>
                          <div className="text-xl lg:text-2xl font-bold text-white">{calculatorResults.tdee}</div>
                          <div className="text-xs text-gray-400">calories/day with activity</div>
                        </div>
                      </div>

                      {/* Goal Calories */}
                      <div className="bg-gradient-to-r from-orange-400/10 to-red-400/10 p-4 lg:p-6 rounded-lg border border-orange-400/20 text-center">
                        <div className="text-orange-400 text-base lg:text-lg font-medium mb-2">
                          Your Daily Calorie Target
                        </div>
                        <div className="text-3xl lg:text-4xl font-bold text-white mb-2">
                          {calculatorResults.goalCalories}
                        </div>
                        <div className="text-xs lg:text-sm text-gray-400">
                          {calculatorData.goal === "lose" && "For healthy weight loss (0.5kg/week)"}
                          {calculatorData.goal === "gain" && "For healthy weight gain (0.5kg/week)"}
                          {calculatorData.goal === "maintain" && "To maintain current weight"}
                        </div>
                      </div>

                      {/* Water Intake */}
                      <div className="bg-gradient-to-r from-blue-400/10 to-cyan-400/10 p-3 lg:p-4 rounded-lg border border-blue-400/20 text-center">
                        <div className="text-blue-400 text-sm lg:text-base font-medium mb-1">Daily Water Intake</div>
                        <div className="text-2xl lg:text-3xl font-bold text-white">
                          {calculatorResults.waterIntake}L
                        </div>
                        <div className="text-xs text-gray-400">Based on your weight and activity level</div>
                      </div>

                      {/* Macros Breakdown */}
                      <div>
                        <h4 className="text-base lg:text-lg font-semibold text-white mb-4 flex items-center">
                          <PieChart className="w-4 lg:w-5 h-4 lg:h-5 mr-2 text-purple-400" />
                          Macro Breakdown
                        </h4>
                        <div className="space-y-3">
                          <div className="flex items-center justify-between p-3 bg-blue-400/10 rounded-lg border border-blue-400/20">
                            <div className="flex items-center">
                              <div className="w-3 lg:w-4 h-3 lg:h-4 bg-blue-400 rounded-full mr-3"></div>
                              <span className="text-white font-medium text-sm lg:text-base">Protein</span>
                            </div>
                            <div className="text-right">
                              <div className="text-blue-400 font-bold text-sm lg:text-base">
                                {calculatorResults.macros.protein.grams}g
                              </div>
                              <div className="text-xs text-gray-400">
                                {calculatorResults.macros.protein.percentage}%
                              </div>
                            </div>
                          </div>
                          <div className="flex items-center justify-between p-3 bg-yellow-400/10 rounded-lg border border-yellow-400/20">
                            <div className="flex items-center">
                              <div className="w-3 lg:w-4 h-3 lg:h-4 bg-yellow-400 rounded-full mr-3"></div>
                              <span className="text-white font-medium text-sm lg:text-base">Carbs</span>
                            </div>
                            <div className="text-right">
                              <div className="text-yellow-400 font-bold text-sm lg:text-base">
                                {calculatorResults.macros.carbs.grams}g
                              </div>
                              <div className="text-xs text-gray-400">{calculatorResults.macros.carbs.percentage}%</div>
                            </div>
                          </div>
                          <div className="flex items-center justify-between p-3 bg-red-400/10 rounded-lg border border-red-400/20">
                            <div className="flex items-center">
                              <div className="w-3 lg:w-4 h-3 lg:h-4 bg-red-400 rounded-full mr-3"></div>
                              <span className="text-white font-medium text-sm lg:text-base">Fat</span>
                            </div>
                            <div className="text-right">
                              <div className="text-red-400 font-bold text-sm lg:text-base">
                                {calculatorResults.macros.fat.grams}g
                              </div>
                              <div className="text-xs text-gray-400">{calculatorResults.macros.fat.percentage}%</div>
                            </div>
                          </div>
                        </div>
                      </div>

                      {/* Timeline */}
                      {calculatorData.goal !== "maintain" && calculatorData.weightGoal && (
                        <div className="bg-gradient-to-r from-purple-400/10 to-pink-400/10 p-3 lg:p-4 rounded-lg border border-purple-400/20">
                          <h4 className="text-purple-400 font-medium mb-2 flex items-center text-sm lg:text-base">
                            <Clock className="w-3 lg:w-4 h-3 lg:h-4 mr-2" />
                            Timeline to Goal
                          </h4>
                          <div className="grid grid-cols-2 gap-4 text-center">
                            <div>
                              <div className="text-xl lg:text-2xl font-bold text-white">
                                {calculatorResults.timeline.weeks}
                              </div>
                              <div className="text-xs text-gray-400">weeks to goal</div>
                            </div>
                            <div>
                              <div className="text-xl lg:text-2xl font-bold text-white">
                                {calculatorResults.timeline.monthlyWeightChange.toFixed(1)}kg
                              </div>
                              <div className="text-xs text-gray-400">per month</div>
                            </div>
                          </div>
                          <Progress value={25} className="w-full mt-4" />
                          <p className="text-xs text-gray-400 text-center mt-2">Safe, sustainable progress</p>
                        </div>
                      )}

                      <div className="text-center pt-4">
                        <Button
                          onClick={() => setIsSignupOpen(true)}
                          className="bg-gradient-to-r from-green-400 to-emerald-500 hover:from-green-500 hover:to-emerald-600 text-black font-semibold px-4 lg:px-6 py-2 lg:py-3 transition-all duration-300 hover:scale-105 text-sm lg:text-base"
                        >
                          Start Tracking with CalorieTrack
                        </Button>
                      </div>
                    </div>
                  ) : (
                    <div className="text-center py-8 lg:py-12">
                      <div className="w-12 lg:w-16 h-12 lg:h-16 bg-gradient-to-r from-gray-700 to-gray-600 rounded-full flex items-center justify-center mx-auto mb-4">
                        <Calculator className="w-6 lg:w-8 h-6 lg:h-8 text-gray-400" />
                      </div>
                      <p className="text-gray-400 text-base lg:text-lg mb-2">Enter your information</p>
                      <p className="text-gray-500 text-sm">Get personalized calorie and macro recommendations</p>
                    </div>
                  )}
                </div>
              </div>

              <div className="mt-6 lg:mt-8 p-3 lg:p-4 bg-blue-400/10 rounded-lg border border-blue-400/20">
                <div className="flex items-start">
                  <Brain className="w-4 lg:w-5 h-4 lg:h-5 text-blue-400 mr-3 mt-0.5 flex-shrink-0" />
                  <div>
                    <h4 className="text-blue-400 font-medium mb-1 text-sm lg:text-base">Science-Based Calculations</h4>
                    <p className="text-gray-300 text-xs lg:text-sm">
                      Our calculator uses the Mifflin-St Jeor equation, proven to be the most accurate method for
                      calculating BMR. Activity multipliers are based on extensive research, and macro recommendations
                      follow evidence-based guidelines from sports nutrition and clinical dietetics.
                    </p>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </section>

      {/* Features Section */}
      <section id="features" className="py-12 lg:py-20 bg-gradient-to-b from-gray-800 to-gray-900" data-animate>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12 lg:mb-16">
            <h2 className="text-3xl lg:text-4xl xl:text-5xl font-bold mb-4 lg:mb-6">
              Powerful{" "}
              <span className="bg-gradient-to-r from-green-400 to-blue-400 bg-clip-text text-transparent">
                Features
              </span>
            </h2>
            <p className="text-lg lg:text-xl text-gray-300 max-w-3xl mx-auto">
              Everything you need to master your nutrition and achieve your health goals
            </p>
          </div>

          <Tabs defaultValue="all" className="mb-8 lg:mb-12">
            <TabsList className="grid w-full grid-cols-3 bg-gray-900 border border-gray-700">
              <TabsTrigger
                value="all"
                className="data-[state=active]:bg-gradient-to-r data-[state=active]:from-green-400 data-[state=active]:to-blue-400 data-[state=active]:text-black transition-all duration-300 text-sm lg:text-base"
              >
                All Features
              </TabsTrigger>
              <TabsTrigger
                value="free"
                className="data-[state=active]:bg-gradient-to-r data-[state=active]:from-green-400 data-[state=active]:to-blue-400 data-[state=active]:text-black transition-all duration-300 text-sm lg:text-base"
              >
                Free Features
              </TabsTrigger>
              <TabsTrigger
                value="premium"
                className="data-[state=active]:bg-gradient-to-r data-[state=active]:from-green-400 data-[state=active]:to-blue-400 data-[state=active]:text-black transition-all duration-300 text-sm lg:text-base"
              >
                Premium Features
              </TabsTrigger>
            </TabsList>

            <TabsContent value="all" className="mt-6 lg:mt-8">
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
                {features.map((feature, index) => (
                  <Card
                    key={index}
                    className="bg-gray-900/50 border-gray-700 hover:border-green-400/50 transition-all duration-500 hover:shadow-lg hover:shadow-green-400/10 group hover:scale-105 backdrop-blur-sm"
                    style={{ animationDelay: `${index * 100}ms` }}
                  >
                    <CardHeader className="pb-4">
                      <div className="flex items-center justify-between mb-4">
                        <div
                          className={`w-12 lg:w-16 h-12 lg:h-16 bg-gradient-to-r ${feature.color} rounded-lg flex items-center justify-center group-hover:scale-110 transition-transform duration-300 shadow-lg`}
                        >
                          <div className="text-black">{feature.icon}</div>
                        </div>
                        {feature.premium && (
                          <Badge className="bg-gradient-to-r from-orange-400 to-red-400 text-black border-0 text-xs">
                            Premium
                          </Badge>
                        )}
                      </div>
                      <CardTitle className="text-white text-lg lg:text-xl group-hover:text-green-400 transition-colors duration-300">
                        {feature.title}
                      </CardTitle>
                    </CardHeader>
                    <CardContent>
                      <CardDescription className="text-gray-300 text-sm lg:text-base leading-relaxed">
                        {feature.description}
                      </CardDescription>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </TabsContent>

            <TabsContent value="free" className="mt-6 lg:mt-8">
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
                {features
                  .filter((f) => !f.premium)
                  .map((feature, index) => (
                    <Card
                      key={index}
                      className="bg-gray-900/50 border-gray-700 hover:border-green-400/50 transition-all duration-500 hover:shadow-lg hover:shadow-green-400/10 group hover:scale-105 backdrop-blur-sm"
                      style={{ animationDelay: `${index * 100}ms` }}
                    >
                      <CardHeader className="pb-4">
                        <div
                          className={`w-12 lg:w-16 h-12 lg:h-16 bg-gradient-to-r ${feature.color} rounded-lg flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-300 shadow-lg`}
                        >
                          <div className="text-black">{feature.icon}</div>
                        </div>
                        <CardTitle className="text-white text-lg lg:text-xl group-hover:text-green-400 transition-colors duration-300">
                          {feature.title}
                        </CardTitle>
                      </CardHeader>
                      <CardContent>
                        <CardDescription className="text-gray-300 text-sm lg:text-base leading-relaxed">
                          {feature.description}
                        </CardDescription>
                      </CardContent>
                    </Card>
                  ))}
              </div>
            </TabsContent>

            <TabsContent value="premium" className="mt-6 lg:mt-8">
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
                {features
                  .filter((f) => f.premium)
                  .map((feature, index) => (
                    <Card
                      key={index}
                      className="bg-gray-900/50 border-gray-700 hover:border-green-400/50 transition-all duration-500 hover:shadow-lg hover:shadow-green-400/10 group hover:scale-105 backdrop-blur-sm"
                      style={{ animationDelay: `${index * 100}ms` }}
                    >
                      <CardHeader className="pb-4">
                        <div className="flex items-center justify-between mb-4">
                          <div
                            className={`w-12 lg:w-16 h-12 lg:h-16 bg-gradient-to-r ${feature.color} rounded-lg flex items-center justify-center group-hover:scale-110 transition-transform duration-300 shadow-lg`}
                          >
                            <div className="text-black">{feature.icon}</div>
                          </div>
                          <Badge className="bg-gradient-to-r from-orange-400 to-red-400 text-black border-0 text-xs">
                            Premium
                          </Badge>
                        </div>
                        <CardTitle className="text-white text-lg lg:text-xl group-hover:text-green-400 transition-colors duration-300">
                          {feature.title}
                        </CardTitle>
                      </CardHeader>
                      <CardContent>
                        <CardDescription className="text-gray-300 text-sm lg:text-base leading-relaxed">
                          {feature.description}
                        </CardDescription>
                      </CardContent>
                    </Card>
                  ))}
              </div>
            </TabsContent>
          </Tabs>
        </div>
      </section>

      {/* How It Works Section */}
      <section id="how-it-works" className="py-12 lg:py-20 bg-gradient-to-b from-gray-900 to-black" data-animate>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12 lg:mb-16">
            <h2 className="text-3xl lg:text-4xl xl:text-5xl font-bold mb-4 lg:mb-6">
              How It{" "}
              <span className="bg-gradient-to-r from-green-400 to-blue-400 bg-clip-text text-transparent">Works</span>
            </h2>
            <p className="text-lg lg:text-xl text-gray-300 max-w-3xl mx-auto">Get started in three simple steps</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 relative">
            {steps.map((step, index) => (
              <div key={index} className="text-center relative group" style={{ animationDelay: `${index * 200}ms` }}>
                <div className="relative mb-6 lg:mb-8">
                  <div
                    className={`w-20 lg:w-24 h-20 lg:h-24 bg-gradient-to-r ${step.color} rounded-full flex items-center justify-center mx-auto shadow-lg shadow-green-400/25 group-hover:scale-110 transition-transform duration-300`}
                  >
                    <div className="text-black">{step.icon}</div>
                  </div>
                  <div className="absolute -bottom-2 left-1/2 transform -translate-x-1/2 w-6 lg:w-8 h-6 lg:h-8 bg-gray-900 rounded-full flex items-center justify-center border-2 border-green-400 group-hover:scale-110 transition-transform duration-300">
                    <span className="text-xs lg:text-sm font-bold text-green-400">{step.number}</span>
                  </div>
                  {index < steps.length - 1 && (
                    <div className="hidden md:block absolute top-10 lg:top-12 left-full w-full h-0.5 bg-gradient-to-r from-green-400 to-blue-400 transform -translate-y-1/2 opacity-50 group-hover:opacity-100 transition-opacity duration-300"></div>
                  )}
                </div>
                <h3 className="text-xl lg:text-2xl font-bold mb-3 lg:mb-4 text-white group-hover:text-green-400 transition-colors duration-300">
                  {step.title}
                </h3>
                <p className="text-gray-300 text-base lg:text-lg leading-relaxed">{step.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Pricing Section */}
      <section id="pricing" className="py-12 lg:py-20 bg-gradient-to-b from-gray-800 to-gray-900" data-animate>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12 lg:mb-16">
            <h2 className="text-3xl lg:text-4xl xl:text-5xl font-bold mb-4 lg:mb-6">
              Choose Your{" "}
              <span className="bg-gradient-to-r from-green-400 to-blue-400 bg-clip-text text-transparent">Plan</span>
            </h2>
            <p className="text-lg lg:text-xl text-gray-300 max-w-3xl mx-auto">Start free and upgrade as you grow</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8">
            {pricingPlans.map((plan, index) => (
              <Card
                key={index}
                className={`relative ${
                  plan.highlighted
                    ? "bg-gradient-to-b from-gray-800 to-gray-900 border-green-400 shadow-lg shadow-green-400/20 transform scale-105"
                    : "bg-gray-800/50 border-gray-700"
                } transition-all duration-500 hover:shadow-lg hover:shadow-green-400/10 hover:scale-105 backdrop-blur-sm`}
                style={{ animationDelay: `${index * 200}ms` }}
              >
                {plan.badge && (
                  <div className="absolute -top-3 lg:-top-4 left-1/2 transform -translate-x-1/2">
                    <Badge className="bg-gradient-to-r from-green-400 to-blue-400 text-black font-semibold px-3 lg:px-4 py-1 border-0 text-xs lg:text-sm">
                      {plan.badge}
                    </Badge>
                  </div>
                )}
                <CardHeader className="text-center pb-4">
                  <CardTitle className="text-xl lg:text-2xl font-bold text-white mb-2">{plan.name}</CardTitle>
                  <div className="mb-4">
                    <span
                      className={`text-3xl lg:text-4xl font-bold bg-gradient-to-r ${plan.color} bg-clip-text text-transparent`}
                    >
                      {plan.price}
                    </span>
                    <span className="text-gray-300 ml-2 text-sm lg:text-base">/{plan.period}</span>
                  </div>
                  <CardDescription className="text-gray-300 text-sm lg:text-base">{plan.description}</CardDescription>
                </CardHeader>
                <CardContent>
                  <ul className="space-y-2 lg:space-y-3 mb-4 lg:mb-6">
                    {plan.features.map((feature, featureIndex) => (
                      <li key={featureIndex} className="flex items-center text-gray-300 text-sm lg:text-base">
                        <CheckCircle className="w-4 lg:w-5 h-4 lg:h-5 mr-2 text-green-400" />
                        {feature}
                      </li>
                    ))}
                  </ul>
                  {plan.limitations && (
                    <div className="text-gray-400 text-sm lg:text-base">
                      <h4 className="font-semibold text-white mb-2">Limitations:</h4>
                      <ul className="list-disc pl-5 space-y-1">
                        {plan.limitations.map((limitation, limitationIndex) => (
                          <li key={limitationIndex}>{limitation}</li>
                        ))}
                      </ul>
                    </div>
                  )}
                </CardContent>
                <div className="text-center mt-4">
                  <Button className="bg-gradient-to-r from-green-400 to-blue-400 hover:from-green-500 hover:to-blue-500 text-black font-semibold px-4 lg:px-6 py-2 lg:py-3 transition-all duration-300 hover:scale-105">
                    {plan.cta}
                  </Button>
                </div>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section id="testimonials" className="py-12 lg:py-20 bg-gradient-to-b from-gray-900 to-black" data-animate>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12 lg:mb-16">
            <h2 className="text-3xl lg:text-4xl xl:text-5xl font-bold mb-4 lg:mb-6">
              What People{" "}
              <span className="bg-gradient-to-r from-green-400 to-blue-400 bg-clip-text text-transparent">Say</span>
            </h2>
            <p className="text-lg lg:text-xl text-gray-300 max-w-3xl mx-auto">Real results from real users</p>
          </div>

          <div className="relative">
            <div className="overflow-hidden rounded-2xl">
              <div
                className="flex transition-transform duration-500"
                style={{ transform: `translateX(-${currentTestimonial * 100}%)` }}
              >
                {testimonials.map((testimonial, index) => (
                  <div key={index} className="w-full flex-shrink-0 px-4 sm:px-6 lg:px-8">
                    <Card className="bg-gray-900/50 border-gray-700 hover:border-green-400/50 transition-all duration-500 hover:shadow-lg hover:shadow-green-400/10 backdrop-blur-sm">
                      <CardHeader className="flex items-center space-x-4 pb-4">
                        <Image
                          src={testimonial.avatar || "/placeholder.svg"}
                          alt={testimonial.name}
                          width={80}
                          height={80}
                          className="rounded-full object-cover shadow-lg"
                        />
                        <div>
                          <CardTitle className="text-white text-lg lg:text-xl">{testimonial.name}</CardTitle>
                          <CardDescription className="text-gray-400 text-sm lg:text-base">
                            {testimonial.role}
                          </CardDescription>
                        </div>
                      </CardHeader>
                      <CardContent>
                        <div className="text-gray-300 text-sm lg:text-base leading-relaxed mb-4">
                          {testimonial.content}
                        </div>
                        <div className="flex items-center justify-between">
                          <div className="flex items-center space-x-1">
                            {[...Array(testimonial.rating)].map((_, i) => (
                              <Sparkles key={i} className="w-4 h-4 text-yellow-400" />
                            ))}
                          </div>
                          {testimonial.verified && (
                            <Badge className="bg-green-400 text-black border-0 text-xs">Verified</Badge>
                          )}
                        </div>
                        {testimonial.results && (
                          <div className="mt-4 p-3 bg-gradient-to-r from-green-400/10 to-blue-400/10 rounded-lg border border-green-400/20">
                            <p className="text-green-400 text-sm lg:text-base font-medium">Results:</p>
                            <p className="text-gray-300 text-sm lg:text-base">{testimonial.results}</p>
                          </div>
                        )}
                      </CardContent>
                    </Card>
                  </div>
                ))}
              </div>
            </div>

            {/* Navigation Dots */}
            <div className="absolute bottom-4 left-1/2 transform -translate-x-1/2 flex space-x-2">
              {testimonials.map((_, index) => (
                <button
                  key={index}
                  className={`w-3 h-3 rounded-full transition-colors duration-300 ${
                    currentTestimonial === index ? "bg-green-400" : "bg-gray-600 hover:bg-gray-500"
                  }`}
                  onClick={() => setCurrentTestimonial(index)}
                ></button>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section id="faq" className="py-12 lg:py-20 bg-gradient-to-b from-gray-800 to-gray-900" data-animate>
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12 lg:mb-16">
            <h2 className="text-3xl lg:text-4xl xl:text-5xl font-bold mb-4 lg:mb-6">
              Frequently Asked{" "}
              <span className="bg-gradient-to-r from-green-400 to-blue-400 bg-clip-text text-transparent">
                Questions
              </span>
            </h2>
            <p className="text-lg lg:text-xl text-gray-300 max-w-3xl mx-auto">Everything you need to know</p>
          </div>

          <div className="space-y-4">
            {faqs.map((faq, index) => (
              <Card key={index} className="bg-gray-900/50 border-gray-700 backdrop-blur-sm">
                <CardHeader className="flex flex-row items-center justify-between">
                  <CardTitle className="text-white text-lg lg:text-xl">{faq.question}</CardTitle>
                  <button
                    onClick={() => setOpenFaq(openFaq === index ? null : index)}
                    className="p-2 text-gray-400 hover:text-white transition-colors duration-300"
                  >
                    {openFaq === index ? <Minus className="w-5 h-5" /> : <Plus className="w-5 h-5" />}
                  </button>
                </CardHeader>
                {openFaq === index && (
                  <CardContent className="pt-0">
                    <CardDescription className="text-gray-300 text-sm lg:text-base leading-relaxed">
                      {faq.answer}
                    </CardDescription>
                  </CardContent>
                )}
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Newsletter Signup */}
      <section className="py-12 lg:py-20 bg-gradient-to-b from-gray-900 to-black">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl lg:text-4xl font-bold text-white mb-6">Stay Updated</h2>
          <p className="text-lg text-gray-300 mb-8">Subscribe to our newsletter for the latest news and updates.</p>
          <form onSubmit={handleNewsletterSignup} className="flex flex-col sm:flex-row gap-4">
            <Input
              type="email"
              placeholder="Enter your email"
              value={newsletterEmail}
              onChange={(e) => setNewsletterEmail(e.target.value)}
              className="bg-gray-800 border-gray-600 text-white focus:border-green-400"
              required
            />
            <Button
              type="submit"
              className="bg-gradient-to-r from-green-400 to-blue-400 hover:from-green-500 hover:to-blue-500 text-black font-semibold transition-all duration-300 hover:scale-105"
              disabled={newsletterStatus === "loading"}
            >
              {newsletterStatus === "loading" ? (
                <div className="flex items-center">
                  Loading...
                  <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-black ml-2"></div>
                </div>
              ) : (
                "Subscribe"
              )}
            </Button>
          </form>
          {newsletterStatus === "success" && <p className="mt-4 text-green-400">Thank you for subscribing!</p>}
          {newsletterStatus === "error" && <p className="mt-4 text-red-400">Invalid email address.</p>}
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-12 lg:py-20 bg-gradient-to-b from-gray-800 to-gray-900">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12 lg:mb-16">
            <h2 className="text-3xl lg:text-4xl font-bold text-white mb-4">Contact Us</h2>
            <p className="text-lg text-gray-300">We'd love to hear from you!</p>
          </div>
          <form onSubmit={handleContactSubmit} className="space-y-4">
            <Input
              type="text"
              placeholder="Your Name"
              value={contactForm.name}
              onChange={(e) => setContactForm({ ...contactForm, name: e.target.value })}
              className="bg-gray-800 border-gray-600 text-white focus:border-green-400"
              required
            />
            <Input
              type="email"
              placeholder="Your Email"
              value={contactForm.email}
              onChange={(e) => setContactForm({ ...contactForm, email: e.target.value })}
              className="bg-gray-800 border-gray-600 text-white focus:border-green-400"
              required
            />
            <Textarea
              placeholder="Your Message"
              value={contactForm.message}
              onChange={(e) => setContactForm({ ...contactForm, message: e.target.value })}
              className="bg-gray-800 border-gray-600 text-white focus:border-green-400"
              rows={4}
              required
            />
            <Button
              type="submit"
              className="bg-gradient-to-r from-green-400 to-blue-400 hover:from-green-500 hover:to-blue-500 text-black font-semibold transition-all duration-300 hover:scale-105"
              disabled={contactStatus === "loading"}
            >
              {contactStatus === "loading" ? (
                <div className="flex items-center">
                  Sending...
                  <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-black ml-2"></div>
                </div>
              ) : (
                "Send Message"
              )}
            </Button>
          </form>
          {contactStatus === "success" && <p className="mt-4 text-green-400">Thank you for your message!</p>}
          {contactStatus === "error" && <p className="mt-4 text-red-400">Something went wrong. Please try again.</p>}
        </div>
      </section>

      {/* Footer */}
      <footer className="py-8 lg:py-12 bg-gray-900 border-t border-gray-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <p className="text-gray-400 text-sm lg:text-base">
            &copy; {new Date().getFullYear()} CalorieTrack. All rights reserved.
          </p>
          <div className="mt-4 flex justify-center space-x-4">
            <Link href="#" className="text-gray-400 hover:text-white transition-colors duration-300">
              Terms of Service
            </Link>
            <Link href="#" className="text-gray-400 hover:text-white transition-colors duration-300">
              Privacy Policy
            </Link>
            <Dialog open={isContactOpen} onOpenChange={setIsContactOpen}>
              <DialogTrigger asChild>
                <Link href="#" className="text-gray-400 hover:text-white transition-colors duration-300">
                  Contact
                </Link>
              </DialogTrigger>
            </Dialog>
          </div>
        </div>
      </footer>
    </div>
  )
}
