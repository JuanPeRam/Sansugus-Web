#!/usr/bin/env python3
"""
Clasificación de la liga → SQL para sansugus.clasificacion (temporada activa).

Lee la API pública de ligamoralzarzal.com (la misma que usa su web en /competitions),
busca el grupo en el que juega Sansugus y escribe en la salida estándar una consulta que
actualiza la clasificación de la temporada activa: inserta o actualiza cada equipo y
borra los que ya no están. No escribe nada en la base de datos: la consulta se ejecuta
aparte (Supabase → SQL, o la tarea programada de los miércoles).

Uso:
    python3 actualizar_clasificacion.py > clasificacion.sql

En stderr avisa de los equipos que no tienen escudo en
sansugus-web/src/rendering/teams_img.ts.
"""
import json
import os
import re
import sys
import urllib.request

API = 'https://ligamoralzarzal.com/api/public'
CLUB_EN_LA_LIGA = 'Sansugus'
# Nombre en la liga → nombre en nuestra base de datos (y en teams_img.ts)
ALIAS = {'Sansugus': 'Sansugus FC'}


def get(path):
    req = urllib.request.Request(f'{API}{path}', headers={'User-Agent': 'sansugus-clasificacion'})
    with urllib.request.urlopen(req, timeout=30) as res:
        return json.load(res)


def grupo_del_club():
    """(competición, grupo, filas) del grupo donde está el club, en la temporada más reciente"""
    for comp in get('/competitions'):
        for grupo in comp.get('groups') or []:
            data = get(f"/standings?competicionId={comp['id']}&grupoId={grupo['id']}&limit=100")
            rows = data.get('rows') or []
            if any(r['team'].strip() == CLUB_EN_LA_LIGA for r in rows):
                return comp, grupo, rows
    sys.exit(f'No se encuentra a {CLUB_EN_LA_LIGA} en ninguna clasificación de {API}/competitions')


def q(s):
    return "'" + s.replace("'", "''") + "'"


def main():
    comp, grupo, rows = grupo_del_club()
    n = len(rows)
    equipos = [ALIAS.get(r['team'].strip(), r['team'].strip()) for r in rows]
    vals = ',\n'.join(
        f"({r['position']},{q(e)},{r['played']},{max(0, (n - 1) - r['played'])},"
        f"{r['won']},{r['drawn']},{r['lost']},{r['goalsFor']},{r['goalsAgainst']},{r['points']})"
        for r, e in zip(rows, equipos)
    )
    print(f"""-- {comp['nombre']} · {grupo['nombre']} ({n} equipos; por_jugar = {n - 1} - jugados)
with t as (select id from sansugus.temporadas where activa limit 1),
v(posicion,equipo,jugados,por_jugar,ganados,empatados,perdidos,goles_favor,goles_contra,puntos) as (values
{vals}),
up as (insert into sansugus.clasificacion (temporada_id,posicion,equipo,jugados,por_jugar,ganados,empatados,perdidos,goles_favor,goles_contra,puntos,actualizada)
  select t.id,v.*,now() from v,t
  on conflict (temporada_id,equipo) do update set posicion=excluded.posicion,jugados=excluded.jugados,
    por_jugar=excluded.por_jugar,ganados=excluded.ganados,empatados=excluded.empatados,perdidos=excluded.perdidos,
    goles_favor=excluded.goles_favor,goles_contra=excluded.goles_contra,puntos=excluded.puntos,actualizada=now()
  returning 1),
del as (delete from sansugus.clasificacion c using t
  where c.temporada_id=t.id and c.equipo not in ({','.join(q(e) for e in equipos)}) returning 1)
select (select count(*) from up) as actualizadas, (select count(*) from del) as borradas;""")

    escudos = os.path.join(os.path.dirname(__file__), '..', 'sansugus-web', 'src', 'rendering', 'teams_img.ts')
    if os.path.exists(escudos):
        conocidos = set(re.findall(r'"([^"]+)"\s*:', open(escudos, encoding='utf-8').read()))
        sin_escudo = [e for e in equipos if e not in conocidos]
        if sin_escudo:
            print('Equipos sin escudo en teams_img.ts: ' + ', '.join(sin_escudo), file=sys.stderr)


if __name__ == '__main__':
    main()
