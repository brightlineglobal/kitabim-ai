import React from 'react';
import { Music, Video } from 'lucide-react';
import { useI18n } from '../../i18n/I18nContext';

const AudioVideoMaterialsView: React.FC = () => {
  const { t } = useI18n();

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100 flex items-center justify-center p-4">
      <div className="max-w-2xl w-full">
        {/* Header Section */}
        <div className="text-center mb-12">
          <div className="flex justify-center gap-4 mb-6">
            <div className="p-4 bg-blue-100 rounded-2xl">
              <Music size={40} className="text-blue-600" />
            </div>
            <div className="p-4 bg-purple-100 rounded-2xl">
              <Video size={40} className="text-purple-600" />
            </div>
          </div>
          
          <h1 className="text-4xl md:text-5xl font-bold text-slate-900 mb-4 uyghur-text">
            ئاۋاز ۋە سىن ماتېرىياللىرى
          </h1>
          <p className="text-xl md:text-2xl text-slate-600 font-medium">
            Audio and Video Materials
          </p>
        </div>

        {/* Coming Soon Content */}
        <div className="bg-white rounded-3xl shadow-lg p-8 md:p-12 text-center">
          <div className="mb-8">
            <div className="inline-block p-6 bg-amber-50 rounded-full mb-6">
              <div className="text-6xl">⏰</div>
            </div>
          </div>

          <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-4 uyghur-text">
            بەت تېزلا تەييار بولىدۇ
          </h2>

          <p className="text-2xl font-semibold text-slate-700 mb-2">
            Coming soon....
          </p>

          <p className="text-slate-500 text-lg mt-6">
            We are working hard to bring you an amazing collection of audio and video learning materials.
          </p>

          <div className="mt-12 pt-8 border-t border-slate-200">
            <p className="text-sm text-slate-500">
              Stay tuned for updates on our latest features!
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AudioVideoMaterialsView;
