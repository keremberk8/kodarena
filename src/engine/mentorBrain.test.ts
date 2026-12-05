import { describe, expect, it } from 'vitest';
import { askKodHoca } from './mentorBrain';

describe('Kod Hoca (mentorBrain) Doğal Sohbet ve Eşleştirme', () => {
  it('"nasıl gidiyor" mesajına AND/OR değil, samimi sohbet cevabı döndürür', () => {
    const reply = askKodHoca('nasıl gidiyor', 'python');
    expect(reply.answer).not.toContain('mantıksal operatörler');
    expect(reply.answer).not.toContain('Short-Circuit');
  });

  it('Java kodu inceleme sorusunda "veya" kelimesinden dolayı AND/OR döndürmez', () => {
    const reply = askKodHoca(
      'Bu Java kodumu inceleyip ne yaptığını veya nasıl daha iyi yazabileceğimi anlatır mısın?',
      'java',
      {
        topic: 'Serbest Atölye (Java)',
        code: 'String ad = "Ada";\nSystem.out.println("Merhaba " + ad);',
      }
    );
    expect(reply.answer).not.toContain('mantıksal operatörler');
    expect(reply.answer).toContain('Kodunu inceledim');
  });

  it('gerçek mantıksal operatör sorusunda and/or/not anlatımını döndürür', () => {
    const reply = askKodHoca('and or mantıksal operatörleri nasıl çalışır?', 'python');
    expect(reply.answer).toContain('mantıksal operatörler');
  });
});
