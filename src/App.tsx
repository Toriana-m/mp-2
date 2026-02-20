
import './App.css'
import FoodList from "./components/FoodList.tsx";
import styled from "styled-components";

import useSWR from "swr";
import type {Food} from "./interfaces/Food.ts";
import ReloadButton from "./components/ReloadButton.tsx";

const ParentDiv=styled.div`
   max-width: 1100px;
    width: 100%;
    margin: 0 auto;
    padding: 0 20px;
    
    
`;

export default function App() {
    /*const [data, setData] = useState<Food[]>([]);

    useEffect(() => {
        async function fetchData():Promise<void> {
            const res = await fetch("https://www.colourlovers.com/api/colors?format=json");
            const rawData = await res.json();
            setData(rawData);
            console.log("This is the data:" +rawData);
        }
            fetchData()
                .then(() => console.log("good"))
                .catch((e: Error) => console.log("There was the error: " + e));

    }, []);

     */
    const{data, error} = useSWR( "https://foodish-api.com/api/",
        (url)=>fetch(url).then(res=>res.json())
    )
    console.log(data);
    if(!data) return <h2>Loading...</h2>
    if(error) return <h2>Error!</h2>
    const foods: Food[] = [];

// got this splitting from geekforgeeks.
    const parts = data.image.split("/");


    const category = parts[4];
    const id = parts[parts.length - 1];


    const newFood: Food = {
        id: id,
        category: category,
        image: data.image
    };



    foods.push(newFood);

    return(
        <ParentDiv>
            <h1>Foodish</h1>
            <ReloadButton/>
           <FoodList data={foods}/>
        </ParentDiv>
    )


}
