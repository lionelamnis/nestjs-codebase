import { Column, Entity, Index, PrimaryGeneratedColumn } from "typeorm";

@Entity("server_ip")
export class ServerIp {
  @PrimaryGeneratedColumn({ type: "integer", name: "id" })
  id: number;

  @Column("character varying", {
    name: "server_name",
    nullable: true,
    default: () => "'server'",
  })
  serverName: string | null;

  @Column("character varying", { name: "ip" })
  ip: string;

  @Column("character varying", { name: "url" })
  url: string;
}
