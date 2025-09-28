import MenuItem from "./components/MenuItem";
import { useOrder } from "./hooks/useOrder";
import { OrderContents } from "./components/OrderContents";
import OrderTotals from "./components/OrderTotals";
import { TipPorcentForm } from "./components/TipPorcentForm";
import { menuItems } from "./data/db"


function App() {

  const {addItem, order, removeItem, placeOrder,tip, setTip} = useOrder()

  console.log(menuItems);
  
  

  return (
    <>
    <header className="bg-teal-400 py-5">
      <h1 className="text-center text-4xl font-black"> Calculadores de Propinas y Consumo</h1>
    </header>

    <main className=" max-w-7xl mx-auto py-20 grid md:grid-cols-2">
      <div className="p-5">
        <h2 className="text-4xl font-black">Menu</h2>
        <div className="space-y-3 mt-10">
       {menuItems.map(item => (
        <MenuItem 
          key={item.id}
          item={item}
          addItem={addItem}
          />
       ))}
        </div>
      </div>
      <div className="border border-dashed border-slate-300 p-5 rounded-lg space-y-0">
        {order.length  ? (
          <>
          <OrderContents 
          order={order}
          removeItem={removeItem}
        />

        <TipPorcentForm 
          setTip={setTip}
          tip={tip}

        />

        <OrderTotals 
          order={order}
          tip={tip}
          placeOrder={placeOrder}
        />
          
          
          </>
        ): (      <p className="text-center">La orden esta Vacia</p>)}
        
        

      </div>
    
    
     </main>


    
    
    </>
  )
}

export default App
