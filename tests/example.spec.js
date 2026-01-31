// @ts-check
import { test, expect } from '@playwright/test';


const testData = [
  { testName: 'Pos_Fun_0001', input: 'machan kohomadha?', expectedOutput: 'මචන් කොහොමද?' },
  { testName: 'Pos_Fun_0002', input: 'lecture eka kiyatadha?', expectedOutput: 'lecture එක කීයටද?' },
  { testName: 'Pos_Fun_0003', input: 'film ekak balamu.', expectedOutput: 'film එකක් බලමු.' },
  { testName: 'Pos_Fun_0004', input: 'Starbucks yamu.', expectedOutput: 'Starbucks යමු.' },
  { testName: 'Pos_Fun_0004_2', input: 'iPhone eka ko?', expectedOutput: 'iPhone එක කෝ?' },
  { testName: 'Pos_Fun_0005', input: 'mama gym yanava.', expectedOutput: 'මම gym යනවා.' },
  { testName: 'Pos_Fun_0006', input: 'Pick Me ekak dhahan.', expectedOutput: 'Pick Me එකක් දාහන්.' },
  { testName: 'Pos_Fun_0007', input: 'lab report eka iwarai.', expectedOutput: 'lab report එක ඉවරයි.' },
  { testName: 'Pos_Fun_0008', input: 'game ekak gahamu.', expectedOutput: 'game එකක් ගහමු.' },
  { testName: 'Pos_Fun_0009', input: 'fried rice oone.', expectedOutput: 'fried rice ඕනේ.' },
  { testName: 'Pos_Fun_0010', input: 'library ekee inne.', expectedOutput: 'library එකේ ඉන්නේ.' },
  { testName: 'Pos_Fun_0011', input: 'Rs 5000 k dhenna.', expectedOutput: 'Rs 5000 ක් දෙන්න.' },
  { testName: 'Pos_Fun_0012', input: '7.30 AM vagee emu.', expectedOutput: '7.30 AM වගේ එමු.' },
  { testName: 'Pos_Fun_0013', input: 'oyaa kohedha?', expectedOutput: 'ඔයා කොහෙද?' },
  { testName: 'Pos_Fun_0014', input: 'machan ada raata Netflix ekee film ekak balamu.', expectedOutput: 'මචන් අද රෑට Netflix එකේ film එකක් බලමු.' },
  { testName: 'Pos_Fun_0015', input: 'slides tika finish karala mata email ekak evanna.', expectedOutput: 'slides ටික finish කරලා මට email එකක් එවන්න.' },
  { testName: 'Pos_Fun_0016', input: 'boarding ekee FAN eka thamaa hadhala ivara nae.', expectedOutput: 'බෝඩිමේ FAN එක තමා හදලා ඉවර නෑ.' },
  { testName: 'Pos_Fun_0017', input: 'gym gihin whey protein ekath ganna oone machan.', expectedOutput: 'gym ගිහින් whey protein එකත් ගන්න ඕනේ මචන්.' },
  { testName: 'Pos_Fun_0018', input: 'api Uber ekak dhaan mall ekata gihin shirt ekak gamu.', expectedOutput: 'අපි Uber එකක් දාන් mall එකට ගිහින් shirt එකක් ගමු.' },
  { testName: 'Pos_Fun_0019', input: 'presentation eka thiyanavaa thava sathiayakin vagee.', expectedOutput: 'presentation එක තියනවා තව සතියකින් වගේ.' },
  { testName: 'Pos_Fun_0020', input: 'library gihin assignment eka type karanna oone.', expectedOutput: 'library ගිහින් assignment එක type කරන්න ඕනේ.' },
  { testName: 'Pos_Fun_0021', input: 'mchn ada raata set welaa kema gamu Starbucks eken.', expectedOutput: 'මචන් අද රෑට සෙට් වෙලා කෑම ගමු Starbucks එකෙන්.' },
  { testName: 'Pos_Fun_0022', input: 'mage iPhone ekee storage iwarai, cloud ekata danna oone.', expectedOutput: 'මගේ iPhone එකේ storage ඉවරයි, cloud එකට දාන්න ඕනේ.' },
  { 
    testName: 'Pos_Fun_0023', 
    input: 'machan adha udhe paandharama lecture ekata yanna oone nisaa mama dhaenma library yanava. lecture ivara velaa api okkoma set velaa canteen eken lunch gamu. hamooma enna oone, naethnam match eka balanna yanna velaava madhi venava. raeeta boarding ekata gihin Netflix ekee aluthma series eka balana gaman assignment eka type karanna hithan inne. oyalath udhavu karanna oone, nethnam mata slides tika finish karanna bae. ada godak busy dhavasak unath api sathi anthe trip ekak yanna plan karamu. iPhone eken photos ganna puluvan nisaa kandy trip eka maaru vei. gym ekath miss karanna bae.', 
    expectedOutput: 'මචන් අද උදේ පාන්දරම lecture එකට යන්න ඕනේ නිසා මම දැන්ම library යනවා. lecture ඉවර වෙලා අපි ඔක්කොම සෙට් වෙලා canteen එකෙන් lunch ගමු. හැමෝම එන්න ඕනේ, නැත්නම් match එක බලන්න යන්න වේලාව මදි වෙනවා. රෑට බෝඩිමට ගිහින් Netflix එකේ අලුත්ම series එක බලන ගමන් assignment එක type කරන්න හිතන් ඉන්නේ. ඔයාලත් උදවු කරන්න ඕනේ, නැත්නම් මට slides ටික finish කරන්න බෑ. අද ගොඩක් busy දවසක් වුණත් අපි සති අන්තේ trip එකක් යන්න plan කරමු. iPhone එකෙන් photos ගන්න පුළුවන් නිසා kandy trip එක මාරු වෙයි. gym එකත් miss කරන්න බෑ.' 
  },
  { 
    testName: 'Pos_Fun_0024', 
    input: 'mama adha ude paandharama gym ekata gihin hodha workout ekak damma. gym ivara velaa mama mage luxury car eken mall ekata giyaa podi shopping paarak danna. mall ekee thiyanava maaru restaurant ekak, ethanin mama lunch ekata kema kaeva. kema kaena gaman mama hithuva ada raeeta mokakdha karanne kiyala. ada raeeta mama mage yaluwo ekka hotel ekakata gihin kema kaava. api hamooma set velaa godak velaa katha kara kara hitiya. mchn oyaa ada kema kaavadha kiyala mata kiyanna. iPhone ekata aluth notification ekak ava high-end clothes wagayak gana, eeka balanna oone. ada dhavasa godak busy unath godak enjoy kala. podi rest ekak aragena thava movie ekak balanna oone Netflix ekee.', 
    expectedOutput: 'මම අද උදේ පාන්දරම gym එකට ගිහින් හොඳ workout එකක් දැම්මා. gym ඉවර වෙලා මම මගේ luxury car එකෙන් mall එකට ගියා පොඩි shopping පාරක් දාන්න. mall එකේ තියනවා මාරු restaurant එකක්, එතනින් මම lunch එකට කෑම කෑවා. කෑම කෑන ගමන් මම හිතුවා අද රෑට මොකක්ද කරන්නේ කියලා. අද රෑට මම මගේ යාළුවෝ එක්ක hotel එකකට ගිහින් කෑම කෑවා. අපි හැමෝම සෙට් වෙලා ගොඩක් වෙලා කතා කර කර හිටියා. මචන් ඔයා අද කෑම කෑවාද කියලා මට කියන්න. iPhone එකට අලුත් notification එකක් ආවා high end clothes වගයක් ගැන, ඒක බලන්න ඕනේ. අද දවස ගොඩක් busy වුණත් ගොඩක් enjoy කළා. පොඩි rest එකක් අරගෙන තව movie එකක් බලන්න ඕනේ Netflix එකේ.' 
  }
];

testData.forEach(({ testName, input, expectedOutput }) => {
  test(`${testName} - Transliteration Check`, async ({ page }) => {

    await page.goto('https://www.swifttranslator.com/');


    const inputBox = page.locator('textarea');
    await inputBox.fill(input);


    await expect(page.locator('body')).toContainText(expectedOutput, { timeout: 15000 });
  });
});