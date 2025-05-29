const C3 = self.C3;
self.C3_GetObjectRefTable = function () {
	return [
		C3.Plugins.Sprite,
		C3.Behaviors.Platform,
		C3.Behaviors.solid,
		C3.Plugins.System.Cnds.EveryTick,
		C3.Plugins.System.Acts.Scroll,
		C3.Plugins.Sprite.Exps.X,
		C3.Plugins.Sprite.Exps.Y,
		C3.Plugins.Sprite.Cnds.OnCollision,
		C3.Plugins.Sprite.Acts.Destroy,
		C3.Plugins.System.Acts.AddVar,
		C3.Plugins.System.Cnds.Compare
	];
};
self.C3_JsPropNameTable = [
	{Plataforma: 0},
	{personagem: 0},
	{Sólido: 0},
	{chão: 0},
	{moeda: 0},
	{porta: 0},
	{moedas: 0}
];

self.InstanceType = {
	personagem: class extends self.ISpriteInstance {},
	chão: class extends self.ISpriteInstance {},
	moeda: class extends self.ISpriteInstance {},
	porta: class extends self.ISpriteInstance {}
}