export interface Task{
    id : number ;
    title  : string;
    description  : string ; 
    completed : boolean; 
    createdAt : Date ;
}

export enum FilterType {
  All  = "ALL", 
  completed = "COMPLETED",
  inprogress = "InProgress"
}