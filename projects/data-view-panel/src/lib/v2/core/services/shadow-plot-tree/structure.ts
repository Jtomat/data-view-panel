export interface StructureNode {
  // токен-ключ класса узла
  token: string;
  // настройки
  configuration: any;
}

export interface StructureTree extends StructureNode {
  children: StructureNode[];
}
