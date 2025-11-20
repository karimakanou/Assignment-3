function vowels_consonants_num(data)
{
  let str = String(data);
  const vowels = "aeiou";
  const consonants = "bcdfghjklmnpqrstvwxyz";
  let vowels_num = 0;
  let consonants_num = 0
  for (let i = 0; i < str.length; i++)
  {
    if (vowels.includes(str.at(i).toLowerCase()))
      vowels_num += 1;
    else if (consonants.includes(str.at(i).toLowerCase()))
      consonants_num += 1;
  }
    return {vowels_num, consonants_num};
}

import express from "express";

const app = express();

app.use(express.static("public"));
app.use(express.text());


app.post("/api", (req, res) => {
  
  let str = req.body;
  res.json(vowels_consonants_num(str))
});

app.listen(3000, () => {
  console.log("up~~");
});


