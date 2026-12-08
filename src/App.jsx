import { DollarSign, Gauge, HandCoins, Pen, Plus, Save, Scale, Trash, TrendingDown, TrendingUp } from 'lucide-react';
import './App.css'
import { useState,useRef, useEffect } from "react";
import { toast } from "@/components/ui/toast"
function App() {
  const [generalGoldPrice, setGeneralGoldPrice] = useState(null);
  const [purchases, setPurchases] = useState([]);
  const [editingId, setEditingId] = useState(null);
  const price=useRef();
  const numberOfGrams=useRef();
  const pricePerGram=useRef();

  


  useEffect(() => { 
    let generalGoldPrice = localStorage.getItem("generalGoldPrice");
    if(!generalGoldPrice) {
      localStorage.setItem("generalGoldPrice", 100);
      generalGoldPrice = 100;
    }
    setGeneralGoldPrice(generalGoldPrice);

    let purchases = localStorage.getItem("purchases");
    if(!purchases) {
      localStorage.setItem("purchases", JSON.stringify([]));
    } else {
      purchases = JSON.parse(purchases);
      setPurchases(purchases);
    }
  }, []);

   
  const handleSave = () => {
    if(!price.current?.value) return;
    localStorage.setItem("generalGoldPrice", price.current?.value);
    setGeneralGoldPrice(price.current?.value);
   
    toast.add({
      type: "success",
      title: "Price updated",
      description: "Gold price has been updated successfully.",
    })
    
  }


  const handleSavePurchase = () => {
    const grams = numberOfGrams.current.value;
    const perGram = pricePerGram.current.value;

    if (!grams || !perGram) {
      toast.add({
        type: "error",
        title: "Missing fields",
        description: "Please fill in all fields.",
        priority: "high",
      });
      return;
    }

    if (editingId !== null) {
      // حالة التعديل: تحديث العنصر الموجود بنفس ID
      const updatedPurchases = purchases.map((purchase) =>
        purchase.id === editingId
          ? {
              ...purchase,
              numberOfGrams: grams,
              pricePerGram: perGram,
              totalPrice: Number(grams) * Number(perGram),
            }
          : purchase
      );

      setPurchases(updatedPurchases);
      localStorage.setItem("purchases", JSON.stringify(updatedPurchases));
      setEditingId(null);

      toast.add({
        type: "success",
        title: "Purchase updated",
        description: "Purchase updated successfully!",
      });
    } else {
      // حالة الإضافة الجديدة
      const newPurchase = {
        id: crypto.randomUUID ? crypto.randomUUID() : Date.now(),
        numberOfGrams: grams,
        pricePerGram: perGram,
        totalPrice: Number(grams) * Number(perGram),
        date: new Date().toLocaleString(),
      };

      const updatedPurchases = [...purchases, newPurchase];
      setPurchases(updatedPurchases);
      localStorage.setItem("purchases", JSON.stringify(updatedPurchases));

      toast.add({
        type: "success",
        title: "Purchase added",
        description: "Purchase added successfully!",
      });
    }

    numberOfGrams.current.value = "";
    pricePerGram.current.value = "";
  };
    
  const totalProfit = purchases.reduce((sum, purchase) => {
    const grams = Number(purchase.numberOfGrams) || 0;
    const boughtPrice = Number(purchase.pricePerGram) || 0;
    const currentPrice = Number(generalGoldPrice) || 0;

    return sum + (currentPrice - boughtPrice) * grams;
}, 0);


  const handleDeletePurchase=(id)=> {
    const updatedPurchases = purchases.filter((purchase) => purchase.id !== id);
    setPurchases(updatedPurchases);
    localStorage.setItem("purchases", JSON.stringify(updatedPurchases));
    
    if (editingId === id) {
      setEditingId(null);
      numberOfGrams.current.value = "";
      pricePerGram.current.value = "";
    }

    toast.add({
      type: "info",
      title: "Purchase deleted",
      description: "The purchase record has been removed.",
    });
  }

  const handleUpdatePurchase=async (id)=> {
    const selectedPurchase = purchases.find((purchase) => purchase.id === id);
    if (!selectedPurchase) return;

    setEditingId(id);
    numberOfGrams.current.value = selectedPurchase.numberOfGrams;
    pricePerGram.current.value = selectedPurchase.pricePerGram;

  }
  const handleCancelEdit = () => {
    setEditingId(null);
    numberOfGrams.current.value = "";
    pricePerGram.current.value = "";
  };

  return (
    <div className="App min-h-screen bg-gray-50 text-gray-900">
      <header className="w-full bg-gray-900 text-white px-4 py-3 shadow-sm">
        <div className="max-w-6xl mx-auto flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Gauge color="#e8cb3a" className="w-7 h-7 sm:w-8 sm:h-8 shrink-0" />
            <h1 className="text-lg sm:text-2xl font-semibold tracking-tight">
              Gold Price Tracker
            </h1>
          </div>
          <div className="flex items-center gap-1.5 bg-gray-800 border border-gray-700 px-3 py-1.5 rounded-lg text-sm font-medium">
            <DollarSign color="#e8cb3a" size={16} />
            <span>USD</span>
          </div>
        </div>
      </header>

      <main className="max-w-6xl w-full mx-auto py-8 px-4 sm:px-6 space-y-8">
        <div className="space-y-2">
          <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight">
            Gold Purchase <span className="italic text-yellow-500">Tracker</span>
          </h1>
          <p className="text-sm sm:text-base text-gray-600">
            Track what you paid and see how each purchase has gained or lost value.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 items-stretch">
          
          <div className="flex flex-col justify-between gap-4 w-full">
            <div className="section-1 w-full bg-gray-900 rounded-xl p-5 shadow-sm border border-gray-800">
              <div className="flex items-center gap-2">
                <Gauge color="#e8cb3a" size={24} />
                <h2 className="text-yellow-100 text-lg sm:text-xl font-medium">
                  Site-wide gold price
                </h2>
              </div>

              <div className="flex items-baseline gap-1.5 mt-4">
                <DollarSign color="#e8cb3a" size={22} className="self-center" />
                <p className="text-yellow-50 text-3xl font-bold tabular-nums">
                  {generalGoldPrice}
                </p>
                <span className="text-sm text-yellow-200/80">/ gram</span>
              </div>
            </div>

            <div className="p-5 bg-white border border-gray-200 shadow-sm rounded-xl flex-1 flex flex-col justify-center">
              <label className="text-sm font-medium text-gray-700">
                Current price per gram
              </label>

              <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-2.5 mt-2">
                <div className="relative flex-1">
                  <DollarSign
                    color="#d97706"
                    size={18}
                    className="absolute left-3 top-1/2 -translate-y-1/2"
                  />
                  <input
                    ref={price}
                    defaultValue={generalGoldPrice}
                    type="number"
                    className="w-full border border-gray-300 focus:outline-none focus:ring-2 focus:ring-yellow-500 focus:border-transparent py-2.5 pl-9 pr-3 bg-gray-50 rounded-lg tabular-nums"
                  />
                </div>

                <button
                  onClick={handleSave}
                  className="flex items-center justify-center gap-2 px-4 py-2.5 bg-gray-900 hover:bg-gray-800 text-white font-medium rounded-lg transition cursor-pointer shrink-0"
                >
                  <Save color="#e8cb3a" size={18} />
                  <span>Save Price</span>
                </button>
              </div>

              <p className="text-xs sm:text-sm mt-3 text-gray-500">
                This price updates the value of every purchase.
              </p>
            </div>
          </div>

          <div className="flex flex-col justify-between p-5 sm:p-6 rounded-xl w-full bg-white border border-gray-200 shadow-sm space-y-5">
            <div className="flex items-center gap-3">
              <div className="bg-yellow-100 p-2.5 rounded-lg">
                <Scale color="#b45309" size={22} />
              </div>
              <h2 className="text-xl sm:text-2xl font-bold text-gray-800">
                {editingId !== null ? "Edit purchase" : "Add purchase"}
              </h2>
            </div>

            <div className="space-y-4">
              <div className="space-y-1.5">
                <label className="text-sm font-medium text-gray-700 block">
                  Gold weight (grams)
                </label>
                <div className="relative">
                  <Scale
                    color="#d97706"
                    size={18}
                    className="absolute left-3 top-1/2 -translate-y-1/2"
                  />
                  <input
                    type="number"
                    min={1}
                    ref={numberOfGrams}
                    placeholder="e.g. 10"
                    className="w-full border border-gray-300 focus:outline-none focus:ring-2 focus:ring-yellow-500 focus:border-transparent py-2.5 pl-10 pr-3 bg-gray-50 rounded-lg tabular-nums"
                  />
                </div>
              </div>

              <div className="space-y-1.5">
                <label className="text-sm font-medium text-gray-700 block">
                  Price per gram
                </label>
                <div className="relative">
                  <DollarSign
                    color="#d97706"
                    size={18}
                    className="absolute left-3 top-1/2 -translate-y-1/2"
                  />
                  <input
                    type="number"
                    min={1}
                    ref={pricePerGram}
                    placeholder="e.g. 150"
                    className="w-full border border-gray-300 focus:outline-none focus:ring-2 focus:ring-yellow-500 focus:border-transparent py-2.5 pl-10 pr-3 bg-gray-50 rounded-lg tabular-nums"
                  />
                </div>
              </div>
            </div>

            <div className="space-y-3 pt-1">
              <p className="text-xs sm:text-sm text-gray-500">
                {editingId !== null
                  ? "Update the values below and save your changes."
                  : "Enter the amount you paid for the full weight."}
              </p>
              <div className="flex items-center gap-2">
                <button
                  onClick={handleSavePurchase}
                  className="flex items-center justify-center gap-2 flex-1 bg-yellow-400 hover:bg-yellow-500 text-gray-900 py-3 px-4 shadow-sm rounded-lg transition duration-150 font-semibold cursor-pointer"
                >
                  {editingId !== null ? <Save size={20} /> : <Plus size={20} />}
                  <span>{editingId !== null ? "Update Purchase" : "Add Purchase"}</span>
                </button>

                {editingId !== null && (
                  <button
                    onClick={handleCancelEdit}
                    className="px-4 py-3 bg-gray-200 hover:bg-gray-300 text-gray-800 rounded-lg transition duration-150 font-semibold cursor-pointer"
                  >
                    Cancel
                  </button>
                )}
              </div>
            </div>
          </div>
        </div>

        <div className="pt-4 space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-3">
              <h2 className="text-xl sm:text-2xl font-bold">Purchase history</h2>
              <span className="text-xs font-medium bg-gray-200 text-gray-700 px-2.5 py-0.5 rounded-full">
                {purchases.length} purchase{purchases.length !== 1 ? "s" : ""}
              </span>
            </div>

            <div className="flex items-center gap-2 bg-white border border-gray-200 px-3.5 py-1.5 rounded-lg shadow-sm font-semibold text-sm sm:text-base">
              <HandCoins className="text-amber-500" size={20} />
              <span className="text-gray-600">Profit:</span>
              <span
                className={`font-bold tabular-nums ${
                  totalProfit > 0
                    ? "text-emerald-600"
                    : totalProfit < 0
                    ? "text-rose-600"
                    : "text-gray-500"
                }`}
              >
                ${totalProfit.toFixed(2)}
              </span>
              {totalProfit > 0 && <TrendingUp className="text-emerald-600" size={18} />}
              {totalProfit < 0 && <TrendingDown className="text-rose-600" size={18} />}
            </div>
          </div>

          <div className="w-full overflow-x-auto bg-white border border-gray-200 rounded-xl shadow-sm">
            <div className="min-w-[500px]">
              <div className="grid grid-cols-5 items-center bg-yellow-100/80 border-b border-yellow-200 px-4 py-3 text-center text-sm font-semibold text-gray-800">
                <p>Recorded</p>
                <p>Weight</p>
                <p>Price per gram</p>
                <p>Total price</p>
                <p>Process</p>
              </div>

              <div className="divide-y divide-gray-100">
                {purchases.map((purchase) => (
                  <div
                    key={purchase.id}
                    className="grid grid-cols-5 items-center px-4 py-3.5 text-center text-sm transition-colors hover:bg-gray-50"
                  >
                    <p className="text-gray-600">{purchase.date}</p>
                    <p className="tabular-nums font-medium">
                      {purchase.numberOfGrams}{" "}
                      <span className="text-amber-600 font-semibold">g</span>
                    </p>
                    <p className="tabular-nums font-medium">
                      <span className="text-amber-600 font-semibold">$</span>
                      {purchase.pricePerGram}
                    </p>
                    <p className="tabular-nums font-semibold">
                      <span className="text-amber-600 font-semibold">$</span>
                      {purchase.totalPrice}
                    </p>
                    <p className='flex items-center justify-center tabular-nums gap-3'>
                      <Pen color="#e8cb3a" size={20} onClick={()=> handleUpdatePurchase(purchase.id)}/>
                      <Trash color="#c23215"  size={20} onClick={()=> handleDeletePurchase(purchase.id)}/>
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
);

}

export default App
