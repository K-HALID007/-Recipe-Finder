"use client";

import { useState } from "react";
import { v4 as uuidv4 } from "uuid";

const API_KEY = import.meta.env.VITE_SPOONACULAR_API_KEY;

const Form = () => {
  const [ingredients, setIngredients] = useState([]);
  const [recipes, setRecipes] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  function signUp(formData) {
    const value = formData.get("ingredient")?.trim();
    if (!value) return;
    const newIngredient = {
      id: uuidv4(),
      name: value,
    };
    setIngredients([...ingredients, newIngredient]);
  }

  async function getRecipes() {
    setLoading(true);
    setError(null);
    setRecipes([]);

    try {
      const ingredientList = ingredients.map((ing) => ing.name).join(",");
      const url = `https://api.spoonacular.com/recipes/findByIngredients?ingredients=${encodeURIComponent(
        ingredientList
      )}&number=100&apiKey=${API_KEY}`;

      const response = await fetch(url);
      if (!response.ok) {
        throw new Error("Failed to fetch recipes");
      }

      const data = await response.json();
      setRecipes(data);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100">
      {/* Hero Section */}
      <div className="bg-white shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <div className="text-center mb-8">
            <div className="flex items-center justify-center gap-4 mb-4">
              <img
                className="h-20 mr-4"
                src="/rr.png"
                alt="Recipe Finder Logo"
              />
              <h1 className="text-4xl font-bold text-gray-900">
                Recipe Finder
              </h1>
            </div>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Turn your ingredients into delicious recipes. Add what you have
              and discover amazing dishes you can make right now.
            </p>
          </div>

          <div className="flex justify-center">
            <form
              action={signUp}
              className="bg-white p-8 rounded-2xl shadow-lg border flex gap-4 max-w-md w-full"
            >
              <input
                className="flex-1 border border-gray-300 rounded-lg px-4 py-3 focus:ring-2 focus:ring-[#D17557] focus:border-transparent outline-none"
                type="text"
                placeholder="e.g. oregano, chicken, tomatoes"
                name="ingredient"
              />
              <button
                type="submit"
                className="text-sm text-white bg-[#D17557] rounded-lg px-6 py-3 hover:bg-[#B86441] transition-colors font-medium whitespace-nowrap"
              >
                + Add
              </button>
            </form>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {ingredients.length === 0 ? (
          <div className="flex items-center justify-center min-h-[70vh]">
            <div className="text-center max-w-lg mx-auto px-6">
              <div className="relative mb-8">
                <div className="w-24 h-24 bg-gradient-to-br from-[#F0EFEB] to-[#E8E6E1] rounded-full flex items-center justify-center mx-auto mb-6 shadow-lg">
                  <svg
                    className="w-12 h-12 text-[#D17557]"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M12 6v6m0 0v6m0-6h6m-6 0H6"
                    />
                  </svg>
                </div>
                <div className="absolute -top-2 -right-2 w-6 h-6 bg-[#D17557] rounded-full opacity-20"></div>
                <div className="absolute -bottom-2 -left-2 w-4 h-4 bg-[#D17557] rounded-full opacity-30"></div>
              </div>

              <h3 className="text-3xl font-bold text-gray-900 mb-4">
                Start Adding Ingredients
              </h3>
              <p className="text-lg text-gray-600 mb-8 leading-relaxed">
                Add the ingredients you have at home, and we'll find amazing
                recipes you can make right now.
              </p>

              <div className="flex items-center justify-center gap-2 text-sm text-gray-500">
                <div className="w-2 h-2 bg-[#D17557] rounded-full animate-pulse"></div>
                <span>Use the form above to get started</span>
                <div className="w-2 h-2 bg-[#D17557] rounded-full animate-pulse delay-300"></div>
              </div>
            </div>
          </div>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Left Column - Ingredients */}
            <div className="lg:col-span-1">
              <div className="bg-white rounded-2xl shadow-lg p-6 sticky top-8">
                <h2 className="text-2xl font-bold text-gray-900 mb-4 flex items-center gap-2">
                  <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                  Your Ingredients
                </h2>
                <div className="space-y-2">
                  {ingredients.map((ingredient) => (
                    <div
                      key={ingredient.id}
                      className="flex items-center gap-3 p-3 bg-[#F0EFEB] rounded-lg"
                    >
                      <div className="w-2 h-2 bg-[#D17557] rounded-full"></div>
                      <span className="text-gray-800 font-medium capitalize">
                        {ingredient.name}
                      </span>
                    </div>
                  ))}
                </div>

                {ingredients.length > 2 && (
                  <div className="mt-6 p-4 bg-gradient-to-r from-[#F0EFEB] to-[#E8E6E1] rounded-xl">
                    <h3 className="font-semibold text-gray-900 mb-2">
                      Ready for recipes?
                    </h3>
                    <p className="text-sm text-gray-600 mb-4">
                      You have {ingredients.length} ingredients. Let's find some
                      amazing recipes!
                    </p>
                    <button
                      onClick={getRecipes}
                      className="w-full bg-[#D17557] text-white px-4 py-3 rounded-lg font-medium hover:bg-[#B86441] transition-colors"
                    >
                      Find Recipes
                    </button>
                  </div>
                )}
              </div>
            </div>

            {/* Right Column - Recipes */}
            <div className="lg:col-span-2">
              {loading && (
                <div className="bg-white rounded-2xl shadow-lg p-8 text-center">
                  <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-[#D17557] mx-auto mb-4"></div>
                  <h3 className="text-xl font-semibold text-gray-900 mb-2">
                    Finding Perfect Recipes
                  </h3>
                  <p className="text-gray-600">
                    Searching through thousands of recipes just for you...
                  </p>
                </div>
              )}

              {error && (
                <div className="bg-white rounded-2xl shadow-lg border-l-4 border-red-500 p-6">
                  <div className="flex items-center gap-3">
                    <div className="w-8 h-8 bg-red-100 rounded-full flex items-center justify-center">
                      <svg
                        className="w-4 h-4 text-red-600"
                        fill="currentColor"
                        viewBox="0 0 20 20"
                      >
                        <path
                          fillRule="evenodd"
                          d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7 4a1 1 0 11-2 0 1 1 0 012 0zm-1-9a1 1 0 00-1 1v4a1 1 0 102 0V6a1 1 0 00-1-1z"
                          clipRule="evenodd"
                        />
                      </svg>
                    </div>
                    <div>
                      <h3 className="font-semibold text-gray-900">
                        Something went wrong
                      </h3>
                      <p className="text-red-600">{error}</p>
                    </div>
                  </div>
                </div>
              )}

              {recipes.length > 0 && (
                <div className="space-y-6">
                  <div className="bg-white rounded-2xl shadow-lg p-6">
                    <h2 className="text-3xl font-bold text-gray-900 mb-2">
                      🍳 Found {recipes.length} Perfect Recipe
                      {recipes.length > 1 ? "s" : ""}!
                    </h2>
                    <p className="text-gray-600">
                      Here are some delicious dishes you can make with your
                      ingredients
                    </p>
                  </div>

                  <div className="grid gap-6">
                    {recipes.map((recipe) => (
                      <div
                        key={recipe.id}
                        className="bg-white rounded-2xl shadow-lg overflow-hidden hover:shadow-xl transition-all duration-300  hover:border-[#D17557]/20"
                      >
                        <div className="md:flex">
                          <div className="md:w-48 md:h-48 w-full h-48 flex-shrink-0">
                            <img
                              src={
                                recipe.image ||
                                "/placeholder.svg?height=200&width=200&query=delicious recipe"
                              }
                              alt={recipe.title}
                              className="w-full h-full object-cover"
                            />
                          </div>
                          <div className="flex-1 p-6">
                            <h3 className="text-2xl font-bold text-gray-900 mb-3 line-clamp-2">
                              {recipe.title}
                            </h3>

                            <div className="flex flex-wrap gap-4 mb-4">
                              <div className="flex items-center gap-2 bg-green-50 px-3 py-1 rounded-full">
                                <div className="w-3 h-3 bg-green-500 rounded-full"></div>
                                <span className="text-sm font-medium text-green-700">
                                  {recipe.usedIngredientCount} ingredients you
                                  have
                                </span>
                              </div>
                              {recipe.missedIngredientCount > 0 && (
                                <div className="flex items-center gap-2 bg-orange-50 px-3 py-1 rounded-full">
                                  <div className="w-3 h-3 bg-orange-400 rounded-full"></div>
                                  <span className="text-sm font-medium text-orange-700">
                                    {recipe.missedIngredientCount} missing
                                    ingredients
                                  </span>
                                </div>
                              )}
                            </div>

                            <div className="flex items-center justify-between">
                              <div className="text-sm text-gray-500">
                                Match:{" "}
                                {Math.round(
                                  (recipe.usedIngredientCount /
                                    (recipe.usedIngredientCount +
                                      recipe.missedIngredientCount)) *
                                    100
                                )}
                                %
                              </div>
                              <a
                                href={`https://spoonacular.com/recipes/${recipe.title
                                  .toLowerCase()
                                  .replace(/ /g, "-")}-${recipe.id}`}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="inline-flex items-center gap-2 bg-[#D17557] text-white px-6 py-3 rounded-lg font-medium hover:bg-[#B86441] transition-colors"
                              >
                                View Full Recipe
                                <svg
                                  className="w-4 h-4"
                                  fill="none"
                                  stroke="currentColor"
                                  viewBox="0 0 24 24"
                                >
                                  <path
                                    strokeLinecap="round"
                                    strokeLinejoin="round"
                                    strokeWidth={2}
                                    d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14"
                                  />
                                </svg>
                              </a>
                            </div>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default Form;
