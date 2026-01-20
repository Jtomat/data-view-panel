export interface StateStreamMsg<T = any> {
  sender: string;
  state: T;
}

export interface DirectionBind {
  name: string;
  inputName: string;
}
