import { usListofPlayers } from "../store/useListofPlayers.js";
export default function ListA() {
 const {getPlayers}=useListofPlayers();

   return(
     <div>
        <h2>List A</h2>
        <u1>
            {getPlayers().map((player)=>(
              <li key={player} >{player}</li>
            ))}
        </u1>
      </div>
   )
}