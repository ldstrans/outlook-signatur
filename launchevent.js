/* LDS TRANSPORTE - automatische Signatur je Absender (Outlook Add-in) */
var IMG = "https://static.wixstatic.com/media/55669c_";
var F = "font-family:Calibri,Arial,sans-serif;";
var A = "font-family:Arial,Helvetica,sans-serif;";
var HEAD = "Dorin-Sava Lazurca &middot; Hafenstra&szlig;e 60/1, 3500 Krems an der Donau &middot; UID&nbsp;ATU69898578<br>" +
  "<b>Vertraulich:</b> Bei irrt&uuml;mlichem Erhalt bitte Absender informieren und Nachricht l&ouml;schen. ";
var TAIL = "<b>Datenschutz:</b> Verarbeitung gem. DSGVO nur zur Auftragsabwicklung.";
var DAVID = ["David", "+43 690 10231739"];

var SIG = {
  "office@ldstransporte.at": {
    ls: "3.4px",
    role: [["fe5701", "B&Uuml;RO "], ["ff732b", "| "], ["ff8d52", "O"], ["ff955d", "F"], ["ff9d69", "F"],
           ["ffa475", "I"], ["ffac80", "C"], ["ffb48c", "E"]],
    rows: [DAVID],
    legal: "<b>Bedingungen:</b> Bef&ouml;rderungen ausschlie&szlig;lich auf Grundlage von CMR, UGB und ABGB; " +
      "Fremden AGB und Sonderklauseln wird widersprochen, insbesondere Vertragsstrafen, Frachtabz&uuml;gen und " +
      "Palettenpauschalen. <b>Kontakt:</b> Auftr&auml;ge an dispo@ldstransporte.at, Rechnungen an " +
      "invoice@ldstransporte.at. "
  },
  "invoice@ldstransporte.at": {
    ls: "3.3px",
    role: [["fe5701", "FAKTURA "], ["ff7832", "| "], ["ffa475", "INVOICING"]],
    rows: [["Faktura", "+43 690 10231739"]],
    legal: "<b>Rechnungen:</b> elektronisch als PDF gem. &sect; 11 Abs. 2 UStG, Papier auf Wunsch; es gelten CMR, " +
      "UGB und ABGB, Fremden AGB und Sonderklauseln wird widersprochen. <b>Zahlung:</b> ohne Abzug in der " +
      "angegebenen Frist; Abz&uuml;ge, Skonto und Vertragsstrafen nur nach schriftlicher Vereinbarung; bei Verzug " +
      "gem. &sect;&sect; 456, 458 UGB. <b>Eingangsrechnungen:</b> nur als PDF mit Auftragsnummer an " +
      "invoice@ldstransporte.at. "
  },
  "dispo@ldstransporte.at": {
    ls: "2.1px",
    role: [["fe5701", "DISPOS"], ["fe5d0a", "I"], ["fe6516", "T"], ["fe6d22", "I"], ["ff752e", "O"],
           ["ff7d3a", "N "], ["ff8c50", "| "], ["ff955d", "D"], ["ff9964", "I"], ["ff9e6b", "S"], ["ffa271", "P"],
           ["ffa778", "A"], ["ffab7f", "T"], ["ffb085", "C"], ["ffb48c", "H"]],
    rows: [["Mihai", "+43 699 12687459"], DAVID],
    legal: "<b>Auftr&auml;ge:</b> Bef&ouml;rderungen ausschlie&szlig;lich auf Grundlage von CMR, UGB und ABGB; " +
      "Fremden AGB und Sonderklauseln wird widersprochen, insbesondere Vertragsstrafen, Frachtabz&uuml;gen und " +
      "Palettenpauschalen. Vertragsinhalt sind allein die vereinbarte Leistung und der Frachtpreis; die " +
      "Durchf&uuml;hrung eines Auftrags bedeutet keine Zustimmung zu abweichenden Bedingungen. Ohne schriftlichen " +
      "Widerspruch vor der Beladung gelten diese Grundlagen als vereinbart. <b>Belege:</b> Ablieferbelege nur " +
      "elektronisch. <b>Rechnungen:</b> an invoice@ldstransporte.at. "
  }
};

/* Mihai schreibt mit der Dispo-Signatur (wie in der Exchange-Regel) */
SIG["dispo@ldstransporte.at"].mail = "dispo@ldstransporte.at";
SIG["m.badic@ldstransporte.at"] = SIG["dispo@ldstransporte.at"];

function row(style, inner) {
  return '<tr><td align="center"' + (style ? ' style="' + style + '"' : "") + ">" + inner + "</td></tr>";
}

function link(href, text, color) {
  return '<a href="' + href + '" style="color:' + color + ';text-decoration:none">' + text + "</a>";
}

function buildSignature(addr) {
  var s = SIG[addr];
  if (!s) { return null; }
  var C = F + "font-size:11pt;color:#888888;line-height:1.6;";
  var role = "", rows = "", i;
  for (i = 0; i < s.role.length; i++) {
    role += '<font color="#' + s.role[i][0] + '">' + s.role[i][1] + "</font>";
  }
  var list = s.rows.concat([["E-Mail", link("mailto:" + (s.mail || addr), s.mail || addr, "#888888")]]);
  for (i = 0; i < list.length; i++) {
    rows += '<tr><td style="' + C + 'padding-right:6px">' + list[i][0] + '</td><td align="right" style="' + C +
      'white-space:nowrap">' + list[i][1] + "</td></tr>";
  }
  var dot = '<font color="#1a1a1a">&nbsp; &middot; &nbsp;</font>';
  var links = link("https://share.google/u3dasKYhY1lnkXWxT", "Standort Wien", "#fe5701") + dot +
    link("https://share.google/gMPvRiHH2P3mUv0mh", "Standort Krems", "#fe5701") + dot +
    link("https://www.instagram.com/lds.transporte", "Instagram", "#fe5701") + dot +
    link("https://www.ldstransporte.at/", "Website", "#fe5701");

  return '<table cellspacing="0" cellpadding="0" border="0" style="width:100%;max-width:420px;color:#1a1a1a">' +
    row(F + "font-size:11pt;color:#888888;padding-bottom:16px", "Mit freundlichen Gr&uuml;&szlig;en | Best Regards") +
    row("padding-bottom:18px", '<img src="' + IMG + '33472d1a35a149c0834bcbb6d0812f71~mv2.gif" alt="LDS TRANSPORTE" ' +
      'width="420" style="width:100%;height:auto;max-width:420px;display:block">') +
    row("", '<img src="' + IMG + '336e143a65d84897828bbd00457e7316~mv2.png" alt="LDS TRANSPORTE" width="190" height="16">') +
    row(A + "font-size:9pt;font-weight:bold;color:#555555;letter-spacing:3px;white-space:nowrap;padding-top:7px",
      "LAZURCA DORIN SAVA") +
    row("padding:14px 0 12px 0;line-height:0;font-size:0", '<img src="' + IMG +
      'ec183d0153ae478aa861f5c92439da94~mv2.png" alt="" width="190" height="2">') +
    row(F + "font-size:10.5pt;font-weight:bold;letter-spacing:" + s.ls + ";white-space:nowrap;padding-bottom:8px", role) +
    row("", '<table align="center" cellspacing="0" cellpadding="0" border="0" style="width:190px">' + rows + "</table>") +
    row(F + "font-size:9.5pt;padding-top:12px", links) +
    row(A + "font-size:7.5pt;font-weight:bold;color:#999999;letter-spacing:1.6px;padding-top:12px",
      "YOUR LOAD &ndash; GOD&rsquo;S HAND &ndash; OUR COMMITMENT") +
    row("padding-top:16px", '<div style="' + F + "font-size:7.5pt;color:#a8a8a8;line-height:1.45;text-align:center;" +
      'border-top:1px solid #e5e5e5;padding-top:8px">' + HEAD + s.legal + TAIL + "</div>") +
    "</table>";
}

function applySignature(event) {
  var item = Office.context.mailbox.item;
  var done = function () { event.completed(); };
  item.from.getAsync(function (res) {
    var addr = "";
    if (res.status === Office.AsyncResultStatus.Succeeded && res.value && res.value.emailAddress) {
      addr = res.value.emailAddress;
    } else {
      addr = Office.context.mailbox.userProfile.emailAddress || "";
    }
    var html = buildSignature(addr.toLowerCase());
    if (!html) { done(); return; }
    item.disableClientSignatureAsync(function () {
      item.body.setSignatureAsync(html, { coercionType: Office.CoercionType.Html }, done);
    });
  });
}

function onNewMessageComposeHandler(event) { applySignature(event); }
function onMessageFromChangedHandler(event) { applySignature(event); }

Office.actions.associate("onNewMessageComposeHandler", onNewMessageComposeHandler);
Office.actions.associate("onMessageFromChangedHandler", onMessageFromChangedHandler);
