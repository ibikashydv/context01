import { create } from "zustand";



export const usListofPlayers=create((set,get)=> ({
players:["John","Jane","Jim","Jill"],
getPlayers: () => get().players,
   
}));