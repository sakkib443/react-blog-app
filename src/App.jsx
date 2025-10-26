import Footer from "./Components/Shared/Footer";
import Header from "./Components/Shared/Header/Header";
import TopHeader from "./Components/Shared/Header/TopHeader";
import Home from "./Page/Home/Home";


const App = () => {
  return (
    <div>
      <TopHeader></TopHeader>
      <Header></Header>
      <div className="bg-[#F5F5FA]">
        <Home></Home>
        <Footer></Footer>
      </div>

    </div>
  );
};

export default App;