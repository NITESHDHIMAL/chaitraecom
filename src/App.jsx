import './App.css'
import { useGetProductQuery } from './services/productApi'

function App() {

  const { data } = useGetProductQuery()

  console.log("my all data", data?.products)

  return (
    <>

      <h1 className='text-center font-bold text-3xl'>Narayan Dai ko Shop</h1>


      <div className='grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-4 px-12'>

        {data?.products?.map((product) => (
          <section className='shadow-md p-4 rounded-md'>
            <img src={product?.images} alt="" />

            <h3 className='text-xl font-bold'>{product?.title}</h3>
            <p className='text-gray-600'>{product?.description}</p>
            <span>{product?.price}</span>
          </section>
        ))}

      </div>


    </>
  )
}

export default App
