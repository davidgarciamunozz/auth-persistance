import { useDispatch, useSelector } from "react-redux";
import type { RootState } from "../redux/store";
import { clearUserID } from "../redux/slices/authSlice";
import { auth } from "../services/firebaseConfig";
import { signOut } from "firebase/auth";
import { useNavigate } from "react-router-dom";


export default function Home() {

const dispatch = useDispatch()
const navigate = useNavigate()
const handleCloseSession = () => {
 // log out from firebase
 signOut(auth)
 .then(() => {
    dispatch(clearUserID())
    navigate('/login')
 })
 .catch((error) => {
    console.log(error)
 })
}

    const user = useSelector((state:RootState) => state.auth.userID)
    return (
        <div>
            <h1>Welcome to the home {user}</h1>
            <button onClick={handleCloseSession}>Log out</button>
        </div>
    )
}