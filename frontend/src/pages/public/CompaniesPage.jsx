import React, { useEffect, useState } from 'react'
import CompanyCard from '../../components/helpers/CompanyCard';
import Loader from '../../components/helpers/Loader';
import api from '../../components/api/api';

const CompaniesPage = () => {
  const [companies,setCompanies] = useState(null);
  const [loading, setLoading] = useState(true);
  const fetchData = async () =>{
    try{

      const res = await api.get("/api/companies");
      console.log(res.data.data);
      setCompanies(res.data.data);
    }
    catch (err){

    }finally{

      setLoading(false);
    }
  }
  useEffect (()=>{
    fetchData();
  },[])
  if (loading) return(
    <main className="flex justify-center items-center">
      <Loader />
    </main>
  ) 
   
  return (
    <main className='min-h-fit'>
      <section className='py-8 '>
        <div>
          <h1 className="font-bold text-2xl">Companies hiring now</h1>
          <p className="text-sm text-gray-400">
            Every company here has been reviewed and approved by our team.
          </p>
        </div>
        {/* {company list} */}
        <div className='grid grid-cols-1 lg:grid-cols-3 md:grid-cols-2 md:gap-4 gap-8 mt-10'>
          {
            companies.map((company) => {
              return (
                <CompanyCard key={company.id} id={company.id} name={company.name} initials={company.initials} description={company.description} website={company.website} location={company.location} accentColor={"indigo"} />
              )
            })
          }
        </div>
      </section>
    </main>
  )
}

export default CompaniesPage