import CategoryBento from "../components/CategoryBento"
import FeaturedEbooks from "../components/FeaturedEbooks"
import FeaturedFreeCourses from "../components/FeaturedFreeCourses"
import FeaturedPaidCourses from "../components/FeaturedPaidCourses"
import HeroSection from "../components/HeroSection"
import LearningHighlightBanner from "../components/LearningHighlightBanner"
import StudentReviews from "../components/StudentReviews"

function Home() {
    return (
        <>
            <HeroSection />
            <CategoryBento />
            <FeaturedFreeCourses />
            <LearningHighlightBanner />
            <FeaturedEbooks />
            <FeaturedPaidCourses />
            <StudentReviews />
        </>
    )
}

export default Home