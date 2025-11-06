import { useState, useEffect } from 'react';
import { Cake, Users, Baby, GraduationCap, ChefHat, Calculator, Info } from 'lucide-react';

export default function Cakeulator() {
  const [mode, setMode] = useState(() => {
    return localStorage.getItem('cakeulator-mode') || 'basic';
  });
  
  const [adults, setAdults] = useState(2);
  const [teenagers, setTeenagers] = useState(0);
  const [children, setChildren] = useState(0);
  
  // Advanced mode inputs
  const [adultsNoKids, setAdultsNoKids] = useState(0);
  const [adultsWithKids, setAdultsWithKids] = useState(2);
  const [adultsWithGrandkids, setAdultsWithGrandkids] = useState(0);
  const [bakers, setBakers] = useState(0);
  
  const [showBreakdown, setShowBreakdown] = useState(false);
  const [showContext, setShowContext] = useState(false);

  useEffect(() => {
    localStorage.setItem('cakeulator-mode', mode);
  }, [mode]);

  const calculateCakes = () => {
    if (mode === 'basic') {
      const base = Math.ceil((adults + teenagers) / 3);
      return {
        total: base,
        breakdown: {
          base,
          peopleCount: adults + teenagers
        }
      };
    } else {
      const base = Math.ceil((adultsNoKids + adultsWithKids + adultsWithGrandkids + teenagers) / 3);
      const modifiers = 
        (adultsNoKids * 0) +
        (adultsWithKids * 1.5) +
        (adultsWithGrandkids * 4) +
        (bakers * 2);
      
      return {
        total: Math.ceil(base + modifiers),
        breakdown: {
          base,
          adultsNoKidsBonus: adultsNoKids * 0,
          adultsWithKidsBonus: adultsWithKids * 1.5,
          adultsWithGrandkidsBonus: adultsWithGrandkids * 4,
          bakersBonus: bakers * 2,
          totalModifiers: modifiers,
          peopleCount: adultsNoKids + adultsWithKids + adultsWithGrandkids + teenagers
        }
      };
    }
  };

  const result = calculateCakes();

  const handleNumberInput = (value: string, setter: (val: number) => void) => {
    const num = parseInt(value) || 0;
    setter(Math.min(Math.max(0, num), 999));
  };

  const totalAdvancedAdults = adultsNoKids + adultsWithKids + adultsWithGrandkids;

  return (
    <div className="min-h-screen bg-gradient-to-br from-red-50 via-white to-blue-50 p-4 md:p-8">
      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <div className="text-center mb-8">
          <div className="flex items-center justify-center gap-3 mb-2">
            <Cake className="w-10 h-10 text-red-600" />
            <h1 className="text-4xl md:text-5xl font-bold text-gray-800">Cakeulator™</h1>
          </div>
          <p className="text-gray-600 text-lg">The Norwegian Kakebord Calculator</p>
        </div>

        {/* Mode Toggle */}
        <div className="bg-white rounded-lg shadow-lg p-6 mb-6">
          <div className="flex items-center justify-center gap-4 mb-4">
            <button
              onClick={() => setMode('basic')}
              className={`px-6 py-3 rounded-lg font-semibold transition-all ${
                mode === 'basic'
                  ? 'bg-red-600 text-white shadow-md'
                  : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
              }`}
            >
              Basic Mode
            </button>
            <button
              onClick={() => setMode('advanced')}
              className={`px-6 py-3 rounded-lg font-semibold transition-all ${
                mode === 'advanced'
                  ? 'bg-red-600 text-white shadow-md'
                  : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
              }`}
            >
              Advanced Mode
            </button>
          </div>
          <p className="text-sm text-gray-500 text-center">
            {mode === 'basic' 
              ? 'Quick calculation using the core formula' 
              : 'Detailed calculation with life stage multipliers'}
          </p>
        </div>

        {/* Input Section */}
        <div className="bg-white rounded-lg shadow-lg p-6 mb-6">
          <h2 className="text-2xl font-bold text-gray-800 mb-4 flex items-center gap-2">
            <Calculator className="w-6 h-6" />
            Guest Count
          </h2>

          {mode === 'basic' ? (
            <div className="space-y-4">
              <div>
                <label className="flex items-center gap-2 text-gray-700 font-semibold mb-2">
                  <Users className="w-5 h-5" />
                  Adults (18+)
                </label>
                <input
                  type="number"
                  min="0"
                  max="999"
                  value={adults}
                  onChange={(e) => handleNumberInput(e.target.value, setAdults)}
                  className="w-full px-4 py-3 border-2 border-gray-300 rounded-lg focus:border-red-500 focus:outline-none text-lg"
                />
              </div>

              <div>
                <label className="flex items-center gap-2 text-gray-700 font-semibold mb-2">
                  <GraduationCap className="w-5 h-5" />
                  Teenagers (12-17)
                </label>
                <input
                  type="number"
                  min="0"
                  max="999"
                  value={teenagers}
                  onChange={(e) => handleNumberInput(e.target.value, setTeenagers)}
                  className="w-full px-4 py-3 border-2 border-gray-300 rounded-lg focus:border-red-500 focus:outline-none text-lg"
                />
              </div>

              <div>
                <label className="flex items-center gap-2 text-gray-700 font-semibold mb-2">
                  <Baby className="w-5 h-5" />
                  Children (0-11)
                </label>
                <input
                  type="number"
                  min="0"
                  max="999"
                  value={children}
                  onChange={(e) => handleNumberInput(e.target.value, setChildren)}
                  className="w-full px-4 py-3 border-2 border-gray-300 rounded-lg focus:border-red-500 focus:outline-none text-lg"
                />
                <p className="text-sm text-gray-500 mt-1">Children don't count toward the cake calculation</p>
              </div>
            </div>
          ) : (
            <div className="space-y-6">
              <div className="bg-blue-50 p-4 rounded-lg">
                <h3 className="font-semibold text-gray-800 mb-3">Adult Breakdown by Life Stage</h3>
                <div className="space-y-3">
                  <div>
                    <label className="text-gray-700 font-medium mb-1 block">
                      Adults without children (×1.0)
                    </label>
                    <input
                      type="number"
                      min="0"
                      max="999"
                      value={adultsNoKids}
                      onChange={(e) => handleNumberInput(e.target.value, setAdultsNoKids)}
                      className="w-full px-4 py-2 border-2 border-gray-300 rounded-lg focus:border-red-500 focus:outline-none"
                    />
                  </div>

                  <div>
                    <label className="text-gray-700 font-medium mb-1 block">
                      Adults with children (×1.5)
                    </label>
                    <input
                      type="number"
                      min="0"
                      max="999"
                      value={adultsWithKids}
                      onChange={(e) => handleNumberInput(e.target.value, setAdultsWithKids)}
                      className="w-full px-4 py-2 border-2 border-gray-300 rounded-lg focus:border-red-500 focus:outline-none"
                    />
                  </div>

                  <div>
                    <label className="text-gray-700 font-medium mb-1 block">
                      Adults with grandchildren (×4.0)
                    </label>
                    <input
                      type="number"
                      min="0"
                      max="999"
                      value={adultsWithGrandkids}
                      onChange={(e) => handleNumberInput(e.target.value, setAdultsWithGrandkids)}
                      className="w-full px-4 py-2 border-2 border-gray-300 rounded-lg focus:border-red-500 focus:outline-none"
                    />
                  </div>
                </div>
                <p className="text-sm text-gray-600 mt-2">Total adults: {totalAdvancedAdults}</p>
              </div>

              <div>
                <label className="flex items-center gap-2 text-gray-700 font-semibold mb-2">
                  <GraduationCap className="w-5 h-5" />
                  Teenagers (12-17)
                </label>
                <input
                  type="number"
                  min="0"
                  max="999"
                  value={teenagers}
                  onChange={(e) => handleNumberInput(e.target.value, setTeenagers)}
                  className="w-full px-4 py-3 border-2 border-gray-300 rounded-lg focus:border-red-500 focus:outline-none text-lg"
                />
              </div>

              <div>
                <label className="flex items-center gap-2 text-gray-700 font-semibold mb-2">
                  <Baby className="w-5 h-5" />
                  Children (0-11)
                </label>
                <input
                  type="number"
                  min="0"
                  max="999"
                  value={children}
                  onChange={(e) => handleNumberInput(e.target.value, setChildren)}
                  className="w-full px-4 py-3 border-2 border-gray-300 rounded-lg focus:border-red-500 focus:outline-none text-lg"
                />
                <p className="text-sm text-gray-500 mt-1">Children don't count toward the cake calculation</p>
              </div>

              <div className="bg-amber-50 p-4 rounded-lg">
                <label className="flex items-center gap-2 text-gray-700 font-semibold mb-2">
                  <ChefHat className="w-5 h-5" />
                  Professional Bakers Attending
                </label>
                <input
                  type="number"
                  min="0"
                  max="999"
                  value={bakers}
                  onChange={(e) => handleNumberInput(e.target.value, setBakers)}
                  className="w-full px-4 py-3 border-2 border-gray-300 rounded-lg focus:border-red-500 focus:outline-none text-lg"
                />
                <p className="text-sm text-gray-600 mt-1">Each baker adds ~2 extra cakes to showcase their skills</p>
              </div>
            </div>
          )}
        </div>

        {/* Results */}
        <div className="bg-gradient-to-br from-red-600 to-red-700 rounded-lg shadow-xl p-8 mb-6 text-white">
          <h2 className="text-2xl font-bold mb-4 text-center">You need:</h2>
          <div className="text-center mb-6">
            <div className="text-7xl font-bold mb-2">{result.total}</div>
            <div className="text-2xl">cake{result.total !== 1 ? 's' : ''}</div>
          </div>

          {/* Visual Cakes */}
          <div className="flex flex-wrap justify-center gap-2 mb-6">
            {Array.from({ length: Math.min(result.total, 20) }).map((_, i) => (
              <Cake key={i} className="w-8 h-8" />
            ))}
            {result.total > 20 && <span className="text-xl">...</span>}
          </div>

          <button
            onClick={() => setShowBreakdown(!showBreakdown)}
            className="w-full bg-white text-red-600 py-3 rounded-lg font-semibold hover:bg-red-50 transition-colors"
          >
            {showBreakdown ? 'Hide' : 'Show'} Calculation Breakdown
          </button>

          {showBreakdown && (
            <div className="mt-4 bg-white text-gray-800 rounded-lg p-4 text-sm">
              {mode === 'basic' ? (
                <div className="space-y-2">
                  <div className="flex justify-between">
                    <span>People counted (adults + teenagers):</span>
                    <span className="font-semibold">{result.breakdown.peopleCount}</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Formula: ⌈{result.breakdown.peopleCount} ÷ 3⌉</span>
                    <span className="font-semibold">{result.breakdown.base} cakes</span>
                  </div>
                  <div className="pt-2 border-t border-gray-200">
                    <div className="flex justify-between font-bold">
                      <span>Total:</span>
                      <span>{result.total} cakes</span>
                    </div>
                  </div>
                </div>
              ) : (
                <div className="space-y-2">
                  <div className="flex justify-between">
                    <span>Base formula ⌈{result.breakdown.peopleCount} ÷ 3⌉:</span>
                    <span className="font-semibold">{result.breakdown.base} cakes</span>
                  </div>
                  {adultsNoKids > 0 && (
                    <div className="flex justify-between text-gray-600">
                      <span>Adults without children ({adultsNoKids} × 0):</span>
                      <span>+{result.breakdown.adultsNoKidsBonus}</span>
                    </div>
                  )}
                  {adultsWithKids > 0 && (
                    <div className="flex justify-between text-gray-600">
                      <span>Adults with children ({adultsWithKids} × 1.5):</span>
                      <span>+{result.breakdown.adultsWithKidsBonus}</span>
                    </div>
                  )}
                  {adultsWithGrandkids > 0 && (
                    <div className="flex justify-between text-gray-600">
                      <span>Adults with grandchildren ({adultsWithGrandkids} × 4):</span>
                      <span>+{result.breakdown.adultsWithGrandkidsBonus}</span>
                    </div>
                  )}
                  {bakers > 0 && (
                    <div className="flex justify-between text-amber-700">
                      <span>Professional bakers ({bakers} × 2):</span>
                      <span>+{result.breakdown.bakersBonus}</span>
                    </div>
                  )}
                  <div className="pt-2 border-t border-gray-200">
                    <div className="flex justify-between font-bold">
                      <span>Total (rounded up):</span>
                      <span>{result.total} cakes</span>
                    </div>
                  </div>
                </div>
              )}
            </div>
          )}
        </div>

        {/* Cultural Context */}
        <div className="bg-white rounded-lg shadow-lg p-6">
          <button
            onClick={() => setShowContext(!showContext)}
            className="w-full flex items-center justify-between text-left"
          >
            <h3 className="text-xl font-bold text-gray-800 flex items-center gap-2">
              <Info className="w-5 h-5" />
              About the Norwegian Kakebord Tradition
            </h3>
            <span className="text-gray-400">{showContext ? '−' : '+'}</span>
          </button>
          
          {showContext && (
            <div className="mt-4 space-y-3 text-gray-700">
              <p>
                The <strong>kakebord</strong> (cake table) is one of Norway's most cherished traditions at family celebrations. It's a beautiful display of community and dugnad culture, where guests showcase their baking skills.
              </p>
              <p>
                <strong>Key principles:</strong>
              </p>
              <ul className="list-disc list-inside space-y-1 ml-4">
                <li>One cake for every 3 people over age 12 (rounded up)</li>
                <li>Children are satisfied with one type; adults prefer variety</li>
                <li>Not all cakes need to be consumed—it's about the presentation</li>
                <li>Professional bakers often bring extra to showcase their talents</li>
                <li>Grandparents with baking experience bring significantly more cakes</li>
              </ul>
              <p className="text-sm italic text-gray-600">
                Based on empirical research from Agder and Rogaland regions. Regional variations may apply!
              </p>
            </div>
          )}
        </div>

        {/* Footer */}
        <div className="text-center mt-8 text-gray-500 text-sm">
          <p>Cakeulator™ • Preserving Norwegian traditions, one cake at a time</p>
        </div>
      </div>
    </div>
  );
}