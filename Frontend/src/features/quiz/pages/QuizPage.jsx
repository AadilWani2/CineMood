import QuizForm from "../components/QuizForm";

function QuizPage() {
  return (
    <div className="space-y-8">
      <header className="space-y-2">
        <h1 className="text-4xl font-bold">
          AI Movie Recommendation Quiz
        </h1>

        <p className="text-gray-500 dark:text-gray-300">
          Answer a few questions and get
          personalized movie recommendations.
        </p>
      </header>

      <QuizForm />
    </div>
  );
}

export default QuizPage;