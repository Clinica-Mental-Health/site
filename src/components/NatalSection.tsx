import React from 'react';
import { Star, Gift, Heart } from 'lucide-react';

export const NatalSection: React.FC = () => {
    return (
        <section className="w-full py-16 bg-gradient-to-b from-red-50 to-red-100">
            <div className="container mx-auto px-4">
                <div className="text-center mb-12">
                    <div className="flex justify-center mb-4">
                        <Star className="w-12 h-12 text-yellow-500 fill-yellow-500 animate-pulse" />
                    </div>
                    <h2 className="text-4xl md:text-5xl font-bold text-red-700 mb-6 font-serif">
                        Feliz Natal e Próspero Ano Novo
                    </h2>
                    <p className="text-lg text-gray-700 max-w-3xl mx-auto mb-8 leading-relaxed">
                        Neste final de ano, a Mental Health deseja a você e sua família momentos de paz,
                        amor e renovação. Que o espírito natalino ilumine seus caminhos e que o próximo ano
                        traga muitas conquistas e saúde mental em dia.
                    </p>
                    <div className="flex justify-center gap-8 text-red-600">
                        <div className="flex flex-col items-center">
                            <Gift className="w-8 h-8 mb-2" />
                            <span className="text-sm font-medium">Presenteie com Amor</span>
                        </div>
                        <div className="flex flex-col items-center">
                            <Heart className="w-8 h-8 mb-2" />
                            <span className="text-sm font-medium">Celebre a Vida</span>
                        </div>
                    </div>
                </div>

                <div className="max-w-4xl mx-auto bg-white rounded-2xl shadow-xl overflow-hidden border-2 border-green-100">
                    <div className="grid md:grid-cols-2">
                        <div className="p-8 flex flex-col justify-center bg-green-50">
                            <h3 className="text-2xl font-bold text-green-800 mb-4">
                                Dezembro: Mês de Luz e Reflexão
                            </h3>
                            <p className="text-gray-700 mb-4">
                                O mês do Natal nos convida a celebrar as pequenas vitórias e a fortalecer os laços de afeto.
                                É tempo de acolher sentimentos, compartilhar sorrisos e renovar as esperanças para o futuro.
                            </p>
                            <p className="text-sm text-green-700 font-medium">
                                * Estamos aqui para apoiar sua jornada de bem-estar neste final de ano.
                            </p>
                        </div>
                        <div className="relative h-64 md:h-auto bg-red-600 flex items-center justify-center overflow-hidden">
                            {/* Decorative background pattern */}
                            <div className="absolute inset-0 opacity-10 bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-white via-transparent to-transparent" />
                            <div className="text-center text-white p-6 relative z-10">
                                <h4 className="text-3xl font-serif font-bold mb-2">Boas Festas!</h4>
                                <p className="opacity-90">São os votos de toda a equipe Mental Health</p>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};
