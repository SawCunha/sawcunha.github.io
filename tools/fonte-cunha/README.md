# Fonte Cunha

Fonte de títulos do portfólio, criada com a skill `font-maker` do [color-and-type](https://github.com/SawCunha/color-and-type). Os traços entram nas hastes em ângulo, como uma cunha na madeira. Tem um peso e todos os acentos do português. Para texto corrido, use a Figtree.

`letras.json` guarda as letras redesenhadas. O mesmo comando sempre gera a mesma fonte:

```bash
uv run fontmaker.py strokes --name "Cunha" --author "Samuel Cunha" --letters letras.json \
  --weight 138 --width .92 --corner cut --radius .45 --contrast .9 --out saida
uvx --from 'fonttools[woff]' fonttools ttLib.woff2 compress -o ../../public/fonts/Cunha.woff2 saida/Cunha-Regular.ttf
```

© Samuel Cunha, todos os direitos reservados.
