export type Address = {
  id: string;
  label: string;
  line: string;
};

export const addresses: Address[] = [
  { id: 'a1', label: 'Home', line: '221B Baker Street, New Delhi 110001' },
  { id: 'a2', label: 'Work', line: 'WeWork, Cyber Hub, Gurugram 122002' },
  { id: 'a3', label: "Mom's Place", line: '14 MG Road, Bengaluru 560001' },
];
