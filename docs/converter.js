const { Renderer } = require('typedoc');
const Handlebars = require('handlebars');

// The unit families share one explanation. Keep every typed signature
// available without repeating the parameter tables for each family.
exports.load = function (app) {
  app.renderer.on(Renderer.EVENT_BEGIN, () => {
    Handlebars.registerPartial('defaultSignature', Handlebars.partials['member.signature']);
    Handlebars.registerHelper('isConverter', name => name === 'converter');
    Handlebars.registerPartial('member.signature', `
{{#if (isConverter name)}}
{{#if @first}}
{{> comment}}

{{> member.sources}}

<details>
<summary>Conversion signatures by unit family</summary>

{{/if}}
{{{signatureTitle accessor}}}

{{#if @last}}
</details>
{{/if}}
{{else}}
{{> defaultSignature}}
{{/if}}
`);
  });
};
