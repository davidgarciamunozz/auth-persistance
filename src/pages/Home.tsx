import { useSelector } from "react-redux";
import type { RootState } from "../redux/store";


export default function Home() {
    const user = useSelector((state:RootState) => state.auth.userID)
    return (
        <div>
            <h1>Welcome to the home {user}</h1>
        </div>
    )
}