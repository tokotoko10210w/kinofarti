საახალწლო კინო ფართი — ვებსაიტის ინსტრუქცია

ფაილები:
- index.html — საიტის გვერდი და სარეგისტრაციო ფორმა
- style.css — დიზაინი
- app.js — ფორმის შემოწმება და Supabase-ში გაგზავნა
- supabase-config.js — შენი Supabase-ის მისამართი და საჯარო გასაღები
- supabase.sql — მონაცემთა ბაზის ცხრილისა და უსაფრთხოების წესების შექმნა

1) Supabase-ის მომზადება
- შედი https://supabase.com-ზე და შექმენი ახალი Project.
- გახსენი SQL Editor → New query.
- ამ პროექტის supabase.sql ფაილის მთელი შიგთავსი ჩასვი და დააჭირე Run-ს.
- Project Settings → API-ში იპოვე Project URL და anon/public key.

2) საიტის დაკავშირება
- გახსენი supabase-config.js.
- YOUR-PROJECT ჩაანაცვლე შენი Project URL-ით.
- YOUR_SUPABASE_ANON_KEY ჩაანაცვლე anon/public key-ით.
- შეინახე ფაილი.

მნიშვნელოვანია:
- გამოიყენე მხოლოდ anon/public key. service_role key არასდროს ჩასვა საიტის კოდში და არ ატვირთო GitHub-ზე.
- Supabase-ში ჩართე Email/Password ავტორიზაცია მხოლოდ იმ შემთხვევაში, თუ მომავალში ცალკე ადმინისტრატორის პანელს დაამატებ. ამ ვერსიაში რეგისტრაციებს ნახავ Supabase Dashboard → Table Editor → party_registrations-ში.
- ცხრილზე ჩართულია Row Level Security (RLS). საიტის სტუმრებს მხოლოდ ახალი ჩანაწერის დამატება შეუძლიათ; არსებული რეგისტრაციების წაკითხვა საჯაროდ არ შეუძლიათ.
- GitHub Pages-ზე ასატვირთად ატვირთე ZIP-ის გახსნილი ფაილები repository-ის მთავარ საქაღალდეში და ჩართე Settings → Pages.

3) შემოწმება
- საიტი გახსენი, შეავსე სატესტო რეგისტრაცია და გაგზავნე.
- Supabase Dashboard → Table Editor → party_registrations-ში უნდა გამოჩნდეს ახალი ჩანაწერი.

შენიშვნა:
Google Form-ის არსებული კითხვები გადმოტანილია ამ გვერდზე. კონკურსების ველი მრავალარჩევიანია. ღონისძიების თარიღი, ადგილი და ბილეთის ფასი გვერდზე საინფორმაციოდ არის ნაჩვენები.
