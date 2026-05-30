import { Link } from 'react-router-dom'
export default function NotFound(){
    return (
        <>
            <h1> Nothing found!</h1>
            <Link to = "/">Go back</Link>
        </>
    )
}