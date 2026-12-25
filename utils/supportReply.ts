const answers: { words: string[], text: string }[] = [
  { words: ['kargo', 'teslimat'], text: 'Siparişler seçtiğiniz kargo seçeneğine göre teslim edilir. Durumu Hesabım > Siparişlerim sayfasından görebilirsiniz.' },
  { words: ['iade', 'değişim'], text: 'İade ve değişim koşulları için sayfanın altındaki “İade ve Değişim” bağlantısına bakabilirsiniz.' },
  { words: ['kupon', 'indirim'], text: 'Kuponlarınız Hesabım > Kuponlarım sayfasındadır. Sepette veya ödemede sipariş özetinden seçebilirsiniz.' },
  { words: ['ödeme', 'kart'], text: 'Bu bir ders projesidir, gerçek ödeme alınmaz. Deneme için 4111 1111 1111 1111 numarasını kullanabilirsiniz.' },
  { words: ['şifre', 'giriş'], text: 'Şifrenizi giriş sayfasındaki “Şifremi unuttum” bağlantısıyla yenileyebilirsiniz.' },
]

/** Canlı destek benzetimi: iletideki anahtar sözcüğe göre hazır yanıt döner. */
export function supportReply(message: string): string {
  const text = message.toLocaleLowerCase('tr')
  const match = answers.find((answer) => answer.words.some((word) => text.includes(word)))
  return match?.text ?? 'Bunu anlayamadım. Kargo, iade, kupon, ödeme veya şifre hakkında sorabilirsiniz; diğer konular için İletişim sayfasını kullanın.'
}
