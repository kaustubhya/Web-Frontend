// import New_Counter_Functional from "./New_Counter_Functional";
// import Old_Counter_Class from "./Old_Counter_Class"; 
// import Old_Counter_Class2 from "./Old_Counter_Class2"; 
import Click_Counter from "./Click_Counter";
import Hover_Counter from "./Hover_Counter";


export const Home = () => {



  return (
    <>
      <h1>Home</h1>
      {/* <Old_Counter_Class name="Counter-Old" /> */}
      {/* <Old_Counter_Class2 name="Counter-Old-2" /> */}
      {/* <New_Counter_Functional name="Counter-New" /> */}
      <Click_Counter name="Click Counter" />
      <Hover_Counter name="Hover Counter" />
    </>
  );
};