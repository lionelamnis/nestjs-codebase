# trading_exchange_be
# generate  typeorm
typeorm-model-generator -h localhost -d tradehub -u postgres -x postgres -e postgres -o ./src --skipIndexes --skipUniqueConstraint --skipSchema

// schema

-- DROP SCHEMA public;

CREATE SCHEMA public AUTHORIZATION pg_database_owner;

COMMENT ON SCHEMA public IS 'standard public schema';

-- DROP SEQUENCE public.users_user_id_seq;

CREATE SEQUENCE public.users_user_id_seq
	INCREMENT BY 1
	MINVALUE 1
	MAXVALUE 2147483647
	START 1
	CACHE 1
	NO CYCLE;

-- Permissions

ALTER SEQUENCE public.users_user_id_seq OWNER TO postgres;
GRANT ALL ON SEQUENCE public.users_user_id_seq TO postgres;
-- public.users definition

-- Drop table

-- DROP TABLE public.users;

CREATE TABLE public.users ( user_id serial4 NOT NULL, email varchar NOT NULL, "password" varchar NULL, created_at timestamp DEFAULT now() NOT NULL, external_userid varchar NOT NULL, CONSTRAINT user_pk PRIMARY KEY (user_id), CONSTRAINT user_unique UNIQUE (email));
CREATE UNIQUE INDEX users_external_userid_idx ON public.users (external_userid text_ops);

-- Permissions

ALTER TABLE public.users OWNER TO postgres;
GRANT ALL ON TABLE public.users TO postgres;


-- public.exchange definition

-- Drop table

-- DROP TABLE public.exchange;

CREATE TABLE public.exchange ( exchange_id serial4 NOT NULL, exchange_name varchar NULL, allow_fast_connect bool DEFAULT false NULL, allow_api_connect varchar DEFAULT true NULL, CONSTRAINT exchange_pk PRIMARY KEY (exchange_id));

-- Permissions

ALTER TABLE public.exchange OWNER TO postgres;
GRANT ALL ON TABLE public.exchange TO postgres;


-- public.user_exchange_key definition

-- Drop table

-- DROP TABLE public.user_exchange_key;

CREATE TABLE public.user_exchange_key ( id serial4 NOT NULL, user_id serial4 NOT NULL, exchange_id serial4 NOT NULL, key_name varchar NOT NULL, api_key varchar NOT NULL, api_secret varchar NOT NULL, is_spot bool DEFAULT true NULL, is_future bool DEFAULT false NULL, created_time timestamp DEFAULT now() NULL, allow_ips varchar NOT NULL, CONSTRAINT user_exchange_key_pk PRIMARY KEY (id));

-- Permissions

ALTER TABLE public.user_exchange_key OWNER TO postgres;
GRANT ALL ON TABLE public.user_exchange_key TO postgres;


-- public.server_ip definition

-- Drop table

-- DROP TABLE public.server_ip;

CREATE TABLE public.server_ip ( id serial4 NOT NULL, server_name varchar DEFAULT 'server'::character varying NULL, ip varchar NOT NULL, url varchar NOT NULL, CONSTRAINT server_ip_pk PRIMARY KEY (id));

-- Permissions

ALTER TABLE public.server_ip OWNER TO postgres;
GRANT ALL ON TABLE public.server_ip TO postgres;




-- Permissions

GRANT ALL ON SCHEMA public TO pg_database_owner;
GRANT USAGE ON SCHEMA public TO public;