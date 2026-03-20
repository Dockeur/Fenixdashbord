// import { Outlet } from "react-router-dom"
import AppSidebar from "../../components/sidebar/AppSidebar"
import './main.css';
import AppNavbar from "../../components/navbar/AppNavbar";


interface MainProps {
  children?: React.ReactNode;                            // ce qui est souvent le cas pour les layouts.
}

function Main({ children }: MainProps) {

 
  return (
    <div className='app-container'>
    <AppSidebar />
    <main className='app-main'>
        <AppNavbar />
        <section className="section">
           {children}
        </section>
    </main>
</div>
  )
}

export default Main